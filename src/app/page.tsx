"use client";

import React, { useEffect } from "react";
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  CardActions,
  IconButton,
  Chip,
  Tooltip,
  Fade,
  Grid,
} from "@mui/material";
import {
  CheckCircle as CheckIcon,
  Delete as DeleteIcon,
  CalendarToday as CalendarIcon,
  Flag as FlagIcon,
  AssignmentLate as EmptyIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useTaskStore, Task } from "@/store/taskStore";

const priorityColors: Record<string, string> = {
  high: "#FF4757",
  medium: "#FFB830",
  low: "#00D9A6",
};

const priorityLabels: Record<string, string> = {
  high: "高",
  medium: "中",
  low: "低",
};

export default function HomePage() {
  const { appUser } = useAuthStore();
  const { tasks, fetchPendingTasks, completeTask, deleteTask } = useTaskStore();

  useEffect(() => {
    if (appUser?.uid) {
      fetchPendingTasks(appUser.uid);
    }
  }, [appUser?.uid, fetchPendingTasks]);

  const handleComplete = async (task: Task) => {
    await completeTask(task.id, task);
  };

  return (
    <Container maxWidth="lg">
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            background: "linear-gradient(135deg, #E8E8F0 30%, #6C63FF 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            mb: 1,
          }}
        >
          未完成任務
        </Typography>
        <Typography variant="body1" color="text.secondary">
          您有 <strong style={{ color: "#6C63FF" }}>{tasks.length}</strong>{" "}
          項待完成任務
        </Typography>
      </Box>

      {/* Empty State */}
      {tasks.length === 0 && (
        <Fade in timeout={600}>
          <Box
            sx={{
              textAlign: "center",
              py: 10,
              px: 4,
            }}
          >
            <EmptyIcon
              sx={{ fontSize: 80, color: "rgba(108, 99, 255, 0.3)", mb: 2 }}
            />
            <Typography variant="h6" color="text.secondary">
              目前沒有未完成的任務
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              前往「新增任務」頁面建立您的第一個任務
            </Typography>
          </Box>
        </Fade>
      )}

      {/* Task Grid */}
      <Grid container spacing={2.5}>
        {tasks.map((task, index) => (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={task.id}>
            <Fade in timeout={300 + index * 100}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  background:
                    "linear-gradient(145deg, rgba(19, 23, 64, 0.8), rgba(19, 23, 64, 0.5))",
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      mb: 1.5,
                    }}
                  >
                    <Chip
                      icon={<FlagIcon sx={{ fontSize: 14 }} />}
                      label={`優先級：${priorityLabels[task.priority]}`}
                      size="small"
                      sx={{
                        backgroundColor: `${priorityColors[task.priority]}22`,
                        color: priorityColors[task.priority],
                        fontWeight: 600,
                        fontSize: "0.72rem",
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3 }}
                  >
                    {task.title}
                  </Typography>

                  {task.description && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{
                        mb: 1.5,
                        display: "-webkit-box",
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {task.description}
                    </Typography>
                  )}

                  {task.dueDate && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                      }}
                    >
                      <CalendarIcon
                        sx={{ fontSize: 14, color: "text.secondary" }}
                      />
                      <Typography variant="caption" color="text.secondary">
                        截止日期：{task.dueDate}
                      </Typography>
                    </Box>
                  )}
                </CardContent>

                <CardActions sx={{ justifyContent: "flex-end", px: 2, pb: 2 }}>
                  <Tooltip title="標記為完成" arrow>
                    <IconButton
                      onClick={() => handleComplete(task)}
                      sx={{
                        color: "#00D9A6",
                        "&:hover": {
                          backgroundColor: "rgba(0, 217, 166, 0.15)",
                        },
                      }}
                    >
                      <CheckIcon />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="刪除任務" arrow>
                    <IconButton
                      onClick={() => deleteTask(task.id)}
                      sx={{
                        color: "#FF4757",
                        "&:hover": {
                          backgroundColor: "rgba(255, 71, 87, 0.15)",
                        },
                      }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </CardActions>
              </Card>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
