"use client";

import React, { useEffect } from "react";
import {
  Container, Typography, Box, Card, CardContent, Chip, Fade,
  Grid, IconButton, Tooltip,
} from "@mui/material";
import {
  History as HistoryIcon, Undo as UndoIcon, Delete as DeleteIcon,
  Flag as FlagIcon, CalendarToday as CalendarIcon, CheckCircle as CheckIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useTaskStore } from "@/store/taskStore";

const pColors: Record<string, string> = { high: "#FF4757", medium: "#FFB830", low: "#00D9A6" };
const pLabels: Record<string, string> = { high: "高", medium: "中", low: "低" };

export default function HistoryPage() {
  const { appUser } = useAuthStore();
  const { historyTasks, fetchHistoryTasks, uncompleteTask, deleteTask } = useTaskStore();

  useEffect(() => {
    if (appUser?.uid) fetchHistoryTasks(appUser.uid);
  }, [appUser?.uid, fetchHistoryTasks]);

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ width: 48, height: 48, borderRadius: "12px", background: "linear-gradient(135deg, #FFB830, #FF6584)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(255,184,48,0.3)" }}>
          <HistoryIcon sx={{ color: "#fff" }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, background: "linear-gradient(135deg, #E8E8F0 30%, #FFB830 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>歷史任務</Typography>
          <Typography variant="body2" color="text.secondary">已完成 <strong style={{ color: "#00D9A6" }}>{historyTasks.length}</strong> 項任務</Typography>
        </Box>
      </Box>

      {historyTasks.length === 0 && (
        <Fade in timeout={600}><Box sx={{ textAlign: "center", py: 10 }}>
          <CheckIcon sx={{ fontSize: 80, color: "rgba(0,217,166,0.3)", mb: 2 }} />
          <Typography variant="h6" color="text.secondary">尚無已完成的任務</Typography>
        </Box></Fade>
      )}

      <Grid container spacing={2.5}>
        {historyTasks.map((task, i) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={task.id}>
            <Fade in timeout={300 + i * 80}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(145deg, rgba(19,23,64,0.6), rgba(19,23,64,0.35))", opacity: 0.85 }}>
                <CardContent sx={{ flexGrow: 1, pb: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                    <CheckIcon sx={{ fontSize: 18, color: "#00D9A6" }} />
                    <Chip icon={<FlagIcon sx={{ fontSize: 12 }} />} label={pLabels[task.priority]} size="small" sx={{ backgroundColor: `${pColors[task.priority]}22`, color: pColors[task.priority], fontWeight: 600, fontSize: "0.7rem", height: 22 }} />
                  </Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 600, textDecoration: "line-through", color: "text.secondary", mb: 0.5 }}>{task.title}</Typography>
                  {task.description && <Typography variant="body2" color="text.secondary" sx={{ opacity: 0.7, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{task.description}</Typography>}
                  {task.dueDate && <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 1 }}><CalendarIcon sx={{ fontSize: 12, color: "text.secondary" }} /><Typography variant="caption" color="text.secondary">{task.dueDate}</Typography></Box>}
                </CardContent>
                <Box sx={{ display: "flex", justifyContent: "flex-end", px: 1, pb: 1 }}>
                  <Tooltip title="恢復為未完成" arrow><IconButton size="small" onClick={() => uncompleteTask(task.id)} sx={{ color: "#FFB830", "&:hover": { backgroundColor: "rgba(255,184,48,0.15)" } }}><UndoIcon fontSize="small" /></IconButton></Tooltip>
                  <Tooltip title="刪除" arrow><IconButton size="small" onClick={() => deleteTask(task.id)} sx={{ color: "#FF4757", "&:hover": { backgroundColor: "rgba(255,71,87,0.15)" } }}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
                </Box>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
