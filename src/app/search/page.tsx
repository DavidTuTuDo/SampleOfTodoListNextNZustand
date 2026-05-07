"use client";

import React, { useState } from "react";
import {
  Container, Typography, Box, TextField, Button, Card, CardContent,
  FormControl, InputLabel, Select, MenuItem, Grid, Chip, Fade,
  IconButton, Tooltip, ToggleButtonGroup, ToggleButton,
} from "@mui/material";
import {
  Search as SearchIcon, Flag as FlagIcon, CheckCircle as CheckIcon,
  Delete as DeleteIcon, CalendarToday as CalendarIcon, FilterList as FilterIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useTaskStore, Task } from "@/store/taskStore";
import type { QueryFilter } from "@/lib/dataConnectHelper";

const pColors: Record<string, string> = { high: "#FF4757", medium: "#FFB830", low: "#00D9A6" };
const pLabels: Record<string, string> = { high: "高", medium: "中", low: "低" };

export default function SearchPage() {
  const { appUser } = useAuthStore();
  const { searchResults, searchTasks, completeTask, deleteTask, clearSearchResults } = useTaskStore();

  const [priority, setPriority] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async () => {
    if (!appUser?.uid) return;
    const filters: QueryFilter[] = [];
    if (priority) filters.push({ field: "priority", operator: "==", value: priority });
    if (status === "completed") filters.push({ field: "completed", operator: "==", value: true });
    if (status === "pending") filters.push({ field: "completed", operator: "==", value: false });
    await searchTasks(appUser.uid, filters);
    setHasSearched(true);
  };

  const handleClear = () => {
    setPriority("");
    setStatus("");
    setDateFrom("");
    setDateTo("");
    setHasSearched(false);
    clearSearchResults();
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ mb: 4, display: "flex", alignItems: "center", gap: 2 }}>
        <Box sx={{ width: 48, height: 48, borderRadius: "12px", background: "linear-gradient(135deg, #6C63FF, #00D9A6)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(108,99,255,0.3)" }}>
          <SearchIcon sx={{ color: "#fff" }} />
        </Box>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 800, background: "linear-gradient(135deg, #E8E8F0 30%, #6C63FF 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>搜尋任務</Typography>
          <Typography variant="body2" color="text.secondary">依條件篩選您的任務</Typography>
        </Box>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 4, background: "linear-gradient(145deg, rgba(19,23,64,0.8), rgba(19,23,64,0.5))" }}>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
            <FilterIcon sx={{ color: "primary.main" }} />
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>篩選條件</Typography>
          </Box>
          <Grid container spacing={2} sx={{ alignItems: "center" }}>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size="small">
                <InputLabel>優先級</InputLabel>
                <Select value={priority} label="優先級" onChange={(e) => setPriority(e.target.value)}>
                  <MenuItem value="">全部</MenuItem>
                  <MenuItem value="low">🟢 低</MenuItem>
                  <MenuItem value="medium">🟡 中</MenuItem>
                  <MenuItem value="high">🔴 高</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <FormControl fullWidth size="small">
                <InputLabel>狀態</InputLabel>
                <Select value={status} label="狀態" onChange={(e) => setStatus(e.target.value)}>
                  <MenuItem value="">全部</MenuItem>
                  <MenuItem value="pending">未完成</MenuItem>
                  <MenuItem value="completed">已完成</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <TextField label="起始日期" type="date" fullWidth size="small" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} slotProps={{ inputLabel: { shrink: true } }} />
            </Grid>
            <Grid size={{ xs: 12, sm: 6, md: 3 }}>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button variant="contained" startIcon={<SearchIcon />} onClick={handleSearch} sx={{ flex: 1, background: "linear-gradient(135deg, #6C63FF, #8B83FF)" }}>搜尋</Button>
                <Button variant="outlined" onClick={handleClear} sx={{ borderColor: "rgba(108,99,255,0.3)", color: "text.secondary" }}>清除</Button>
              </Box>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Results */}
      {hasSearched && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          找到 <strong style={{ color: "#6C63FF" }}>{searchResults.length}</strong> 項結果
        </Typography>
      )}

      <Grid container spacing={2.5}>
        {searchResults.map((task, i) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={task.id}>
            <Fade in timeout={300 + i * 80}>
              <Card sx={{ height: "100%", display: "flex", flexDirection: "column", background: "linear-gradient(145deg, rgba(19,23,64,0.8), rgba(19,23,64,0.5))" }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5 }}>
                    <Chip icon={<FlagIcon sx={{ fontSize: 14 }} />} label={pLabels[task.priority]} size="small" sx={{ backgroundColor: `${pColors[task.priority]}22`, color: pColors[task.priority], fontWeight: 600 }} />
                    <Chip label={task.completed ? "已完成" : "未完成"} size="small" sx={{ backgroundColor: task.completed ? "rgba(0,217,166,0.15)" : "rgba(255,184,48,0.15)", color: task.completed ? "#00D9A6" : "#FFB830", fontWeight: 600 }} />
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, textDecoration: task.completed ? "line-through" : "none", color: task.completed ? "text.secondary" : "text.primary" }}>{task.title}</Typography>
                  {task.description && <Typography variant="body2" color="text.secondary" sx={{ display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{task.description}</Typography>}
                  {task.dueDate && <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, mt: 1 }}><CalendarIcon sx={{ fontSize: 14, color: "text.secondary" }} /><Typography variant="caption" color="text.secondary">{task.dueDate}</Typography></Box>}
                </CardContent>
                <Box sx={{ display: "flex", justifyContent: "flex-end", px: 2, pb: 1.5 }}>
                  {!task.completed && <Tooltip title="完成" arrow><IconButton onClick={() => completeTask(task.id, task)} sx={{ color: "#00D9A6" }}><CheckIcon /></IconButton></Tooltip>}
                  <Tooltip title="刪除" arrow><IconButton onClick={() => deleteTask(task.id)} sx={{ color: "#FF4757" }}><DeleteIcon /></IconButton></Tooltip>
                </Box>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>

      {hasSearched && searchResults.length === 0 && (
        <Box sx={{ textAlign: "center", py: 8 }}>
          <SearchIcon sx={{ fontSize: 64, color: "rgba(108,99,255,0.2)", mb: 2 }} />
          <Typography variant="h6" color="text.secondary">找不到符合條件的任務</Typography>
        </Box>
      )}
    </Container>
  );
}
