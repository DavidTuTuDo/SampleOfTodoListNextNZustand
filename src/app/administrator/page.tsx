"use client";

import React, { useEffect, useState } from "react";
import {
  Container, Typography, Box, Card, CardContent, Button, TextField,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  IconButton, Tooltip, Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, MenuItem, Chip, Switch, FormControlLabel, Fade,
} from "@mui/material";
import {
  AdminPanelSettings as AdminIcon, Edit as EditIcon, Delete as DeleteIcon,
  PersonAdd as AddIcon, Save as SaveIcon, Close as CloseIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useAdminStore } from "@/store/adminStore";
import { useRouter } from "next/navigation";
import { useNotificationStore } from "@/store/notificationStore";
import type { AppUser } from "@/store/authStore";

type UserFormData = {
  email: string; displayName: string; role: "user" | "admin"; isActive: boolean;
  uid: string; photoURL: string; firstTaskCreated: boolean;
};

const emptyForm: UserFormData = {
  email: "", displayName: "", role: "user", isActive: true,
  uid: "", photoURL: "", firstTaskCreated: false,
};

export default function AdministratorPage() {
  const { appUser } = useAuthStore();
  const { users, fetchAllUsers, updateUser, deleteUser, createUser } = useAdminStore();
  const { showNotification } = useNotificationStore();
  const router = useRouter();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<AppUser | null>(null);
  const [form, setForm] = useState<UserFormData>(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  useEffect(() => {
    if (appUser?.role !== "admin") {
      router.push("/");
      return;
    }
    fetchAllUsers();
  }, [appUser, router, fetchAllUsers]);

  const openCreate = () => { setEditingUser(null); setForm(emptyForm); setDialogOpen(true); };
  const openEdit = (u: AppUser) => {
    setEditingUser(u);
    setForm({ email: u.email, displayName: u.displayName, role: u.role, isActive: u.isActive, uid: u.uid, photoURL: u.photoURL, firstTaskCreated: u.firstTaskCreated ?? false });
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (editingUser) {
      await updateUser(editingUser.id, form);
      showNotification(`已更新用戶：${form.displayName}`, "success");
    } else {
      await createUser(form as Omit<AppUser, "id">);
      showNotification(`已新增用戶：${form.displayName}`, "success");
    }
    setDialogOpen(false);
  };

  const handleDelete = async (id: string) => {
    await deleteUser(id);
    showNotification("已刪除用戶", "warning");
    setDeleteConfirmId(null);
  };

  if (appUser?.role !== "admin") return null;

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Box sx={{ width: 48, height: 48, borderRadius: "12px", background: "linear-gradient(135deg, #FF6584, #FFB830)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(255,101,132,0.3)" }}>
            <AdminIcon sx={{ color: "#fff" }} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, background: "linear-gradient(135deg, #E8E8F0 30%, #FF6584 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>會員管理</Typography>
            <Typography variant="body2" color="text.secondary">共 <strong style={{ color: "#6C63FF" }}>{users.length}</strong> 位用戶</Typography>
          </Box>
        </Box>
        <Button variant="contained" startIcon={<AddIcon />} onClick={openCreate} sx={{ background: "linear-gradient(135deg, #6C63FF, #8B83FF)" }}>新增用戶</Button>
      </Box>

      <Fade in timeout={600}>
        <Card sx={{ background: "linear-gradient(145deg, rgba(19,23,64,0.8), rgba(19,23,64,0.5))" }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ "& th": { fontWeight: 700, color: "text.secondary", borderColor: "rgba(108,99,255,0.15)" } }}>
                  <TableCell>名稱</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>角色</TableCell>
                  <TableCell>狀態</TableCell>
                  <TableCell align="right">操作</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id} sx={{ "&:hover": { backgroundColor: "rgba(108,99,255,0.05)" }, "& td": { borderColor: "rgba(108,99,255,0.1)" } }}>
                    <TableCell>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>{u.displayName || "—"}</Typography>
                    </TableCell>
                    <TableCell><Typography variant="body2" color="text.secondary">{u.email}</Typography></TableCell>
                    <TableCell>
                      <Chip label={u.role === "admin" ? "管理員" : "一般用戶"} size="small"
                        sx={{ fontWeight: 600, backgroundColor: u.role === "admin" ? "rgba(255,184,48,0.15)" : "rgba(108,99,255,0.15)", color: u.role === "admin" ? "#FFB830" : "#6C63FF" }} />
                    </TableCell>
                    <TableCell>
                      <Chip label={u.isActive ? "啟用" : "停用"} size="small"
                        sx={{ fontWeight: 600, backgroundColor: u.isActive ? "rgba(0,217,166,0.15)" : "rgba(255,71,87,0.15)", color: u.isActive ? "#00D9A6" : "#FF4757" }} />
                    </TableCell>
                    <TableCell align="right">
                      <Tooltip title="編輯" arrow><IconButton onClick={() => openEdit(u)} sx={{ color: "#6C63FF" }}><EditIcon /></IconButton></Tooltip>
                      <Tooltip title="刪除" arrow><IconButton onClick={() => setDeleteConfirmId(u.id)} sx={{ color: "#FF4757" }}><DeleteIcon /></IconButton></Tooltip>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </Fade>

      {/* Edit/Create Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth
        slotProps={{ paper: { sx: { background: "rgba(19,23,64,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(108,99,255,0.2)" } } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>{editingUser ? "編輯用戶" : "新增用戶"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2.5, pt: "16px !important" }}>
          <TextField label="顯示名稱" value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} fullWidth />
          <TextField label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} fullWidth type="email" />
          <FormControl fullWidth>
            <InputLabel>角色</InputLabel>
            <Select value={form.role} label="角色" onChange={(e) => setForm({ ...form, role: e.target.value as "user" | "admin" })}>
              <MenuItem value="user">一般用戶</MenuItem>
              <MenuItem value="admin">管理員</MenuItem>
            </Select>
          </FormControl>
          <FormControlLabel control={<Switch checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} color="success" />} label="帳號啟用" />
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setDialogOpen(false)} sx={{ color: "text.secondary" }}>取消</Button>
          <Button variant="contained" startIcon={<SaveIcon />} onClick={handleSave} sx={{ background: "linear-gradient(135deg, #6C63FF, #8B83FF)" }}>儲存</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog open={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)}
        slotProps={{ paper: { sx: { background: "rgba(19,23,64,0.97)", backdropFilter: "blur(20px)", border: "1px solid rgba(255,71,87,0.2)" } } }}>
        <DialogTitle sx={{ fontWeight: 700 }}>確認刪除</DialogTitle>
        <DialogContent><Typography>確定要刪除此用戶嗎？此操作無法復原。</Typography></DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmId(null)} sx={{ color: "text.secondary" }}>取消</Button>
          <Button variant="contained" color="error" onClick={() => deleteConfirmId && handleDelete(deleteConfirmId)}>刪除</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}
