/**
 * Firebase Data Connect Helper
 * Provides batch CRUD operations and transaction support.
 * All API calls in the application go through this helper.
 */

import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  writeBatch,
  runTransaction,
  DocumentReference,
  DocumentData,
  QueryConstraint,
  WhereFilterOp,
  OrderByDirection,
  Timestamp,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Types ───────────────────────────────────────────────────────────

export interface QueryFilter {
  field: string;
  operator: WhereFilterOp;
  value: unknown;
}

export interface QueryOrder {
  field: string;
  direction?: OrderByDirection;
}

export interface QueryOptions {
  filters?: QueryFilter[];
  orders?: QueryOrder[];
  limitCount?: number;
  startAfterDoc?: DocumentData;
}

export interface BatchOperation {
  type: "create" | "update" | "delete";
  collection: string;
  id?: string;
  data?: Record<string, unknown>;
}

export interface TransactionOperation {
  type: "get" | "create" | "update" | "delete";
  collection: string;
  id: string;
  data?: Record<string, unknown>;
}

// ─── Single CRUD ─────────────────────────────────────────────────────

/** Create a document and return its ID */
export const createDocument = async (
  collectionName: string,
  data: Record<string, unknown>
): Promise<string> => {
  const docRef = await addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
};

/** Read a single document by ID */
export const readDocument = async <T = DocumentData>(
  collectionName: string,
  docId: string
): Promise<(T & { id: string }) | null> => {
  const docSnap = await getDoc(doc(db, collectionName, docId));
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as T & { id: string };
};

/** Read multiple documents with optional filters, ordering, and pagination */
export const readDocuments = async <T = DocumentData>(
  collectionName: string,
  options?: QueryOptions
): Promise<(T & { id: string })[]> => {
  const constraints: QueryConstraint[] = [];

  if (options?.filters) {
    for (const f of options.filters) {
      constraints.push(where(f.field, f.operator, f.value));
    }
  }

  if (options?.orders) {
    for (const o of options.orders) {
      constraints.push(orderBy(o.field, o.direction ?? "asc"));
    }
  }

  if (options?.limitCount) {
    constraints.push(limit(options.limitCount));
  }

  if (options?.startAfterDoc) {
    constraints.push(startAfter(options.startAfterDoc));
  }

  const q = query(collection(db, collectionName), ...constraints);
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }) as T & { id: string });
};

/** Update a document by ID (merge) */
export const updateDocument = async (
  collectionName: string,
  docId: string,
  data: Record<string, unknown>
): Promise<void> => {
  await updateDoc(doc(db, collectionName, docId), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

/** Delete a document by ID */
export const deleteDocument = async (
  collectionName: string,
  docId: string
): Promise<void> => {
  await deleteDoc(doc(db, collectionName, docId));
};

// ─── Batch CRUD ──────────────────────────────────────────────────────

/**
 * Execute multiple operations in a single batch.
 * Firestore batches support up to 500 operations.
 * This helper auto-splits into chunks of 500.
 */
export const executeBatch = async (
  operations: BatchOperation[]
): Promise<string[]> => {
  const BATCH_LIMIT = 500;
  const createdIds: string[] = [];

  for (let i = 0; i < operations.length; i += BATCH_LIMIT) {
    const chunk = operations.slice(i, i + BATCH_LIMIT);
    const batch = writeBatch(db);

    for (const op of chunk) {
      const colRef = collection(db, op.collection);

      switch (op.type) {
        case "create": {
          const newDocRef = doc(colRef);
          batch.set(newDocRef, {
            ...op.data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          createdIds.push(newDocRef.id);
          break;
        }
        case "update": {
          if (!op.id) throw new Error("Batch update requires an id");
          const updateRef = doc(db, op.collection, op.id);
          batch.update(updateRef, {
            ...op.data,
            updatedAt: serverTimestamp(),
          });
          break;
        }
        case "delete": {
          if (!op.id) throw new Error("Batch delete requires an id");
          const deleteRef = doc(db, op.collection, op.id);
          batch.delete(deleteRef);
          break;
        }
      }
    }

    await batch.commit();
  }

  return createdIds;
};

// ─── Transactions ────────────────────────────────────────────────────

/**
 * Execute operations inside a Firestore transaction.
 * Ensures atomicity: all succeed or all fail.
 */
export const executeTransaction = async <T = unknown>(
  operations: TransactionOperation[]
): Promise<T[]> => {
  return runTransaction(db, async (transaction) => {
    const results: T[] = [];

    // Phase 1: all reads first (Firestore requirement)
    const reads = operations.filter((op) => op.type === "get");
    const readResults = new Map<string, DocumentData | null>();

    for (const op of reads) {
      const ref = doc(db, op.collection, op.id);
      const snap = await transaction.get(ref);
      readResults.set(
        `${op.collection}/${op.id}`,
        snap.exists() ? { id: snap.id, ...snap.data() } : null
      );
    }

    // Push read results
    for (const [, value] of readResults) {
      if (value) results.push(value as T);
    }

    // Phase 2: writes
    const writes = operations.filter((op) => op.type !== "get");
    for (const op of writes) {
      const ref: DocumentReference = doc(db, op.collection, op.id);

      switch (op.type) {
        case "create":
          transaction.set(ref, {
            ...op.data,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
          break;
        case "update":
          transaction.update(ref, {
            ...op.data,
            updatedAt: serverTimestamp(),
          });
          break;
        case "delete":
          transaction.delete(ref);
          break;
      }
    }

    return results;
  });
};

// ─── Utility ─────────────────────────────────────────────────────────

/** Convert a Firestore Timestamp to a JS Date */
export const toDate = (timestamp: Timestamp | null | undefined): Date | null => {
  if (!timestamp) return null;
  return timestamp.toDate();
};

/** Generate a server timestamp for client-side usage */
export { serverTimestamp };
