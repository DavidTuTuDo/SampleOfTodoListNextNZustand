"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Card,
  CardContent,
  Fade,
} from "@mui/material";
import {
  Add as AddIcon,
  Title as TitleIcon,
  Description as DescIcon,
  Flag as FlagIcon,
  CalendarToday as CalendarIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import { useTaskStore } from "@/store/taskStore";
import { useNotificationStore } from "@/store/notificationStore";

export default function AppendPage() {
  const router = useRouter();
  const { appUser } = useAuthStore();
  const { addTask } = useTaskStore();
  const { showNotification } = useNotificationStore();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showNotification("請輸入任務標題", "warning");
      return;
    }
    if (!appUser) return;

    await addTask({
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
      userId: appUser.uid,
      userEmail: appUser.email,
      userName: appUser.displayName,
    });

    showNotification("✅ 任務新增成功！", "success");
    setTitle("");
    setDescription("");
    setPriority("medium");
    setDueDate("");
    router.push("/");
  };

  return (
    <Container maxWidth="sm">
      <Fade in timeout={600}>
        <Box>
          {/* Header */}
          <Box sx={{ mb: 4, textAlign: "center" }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: "16px",
                background: "linear-gradient(135deg, #6C63FF, #FF6584)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                mx: "auto",
                mb: 2,
                boxShadow: "0 8px 24px rgba(108, 99, 255, 0.3)",
              }}
            >
              <AddIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Box>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                background:
                  "linear-gradient(135deg, #E8E8F0 30%, #6C63FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              新增任務
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              填寫以下資訊來建立新的任務
            </Typography>
          </Box>

          {/* Form */}
          <Card
            sx={{
              background:
                "linear-gradient(145deg, rgba(19, 23, 64, 0.8), rgba(19, 23, 64, 0.5))",
            }}
          >
            <CardContent sx={{ p: { xs: 3, md: 4 } }}>
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: "flex", flexDirection: "column", gap: 3 }}
              >
                <TextField
                  label="任務標題"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                  fullWidth
                  placeholder="例如：完成專案報告"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <TitleIcon
                          sx={{ mr: 1, color: "text.secondary", fontSize: 20 }}
                        />
                      ),
                    },
                  }}
                />

                <TextField
                  label="任務描述"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  multiline
                  rows={4}
                  fullWidth
                  placeholder="描述任務的詳細內容..."
                  slotProps={{
                    input: {
                      startAdornment: (
                        <DescIcon
                          sx={{
                            mr: 1,
                            color: "text.secondary",
                            fontSize: 20,
                            alignSelf: "flex-start",
                            mt: 1,
                          }}
                        />
                      ),
                    },
                  }}
                />

                <FormControl fullWidth>
                  <InputLabel>優先級</InputLabel>
                  <Select
                    value={priority}
                    label="優先級"
                    onChange={(e) =>
                      setPriority(e.target.value as "low" | "medium" | "high")
                    }
                    startAdornment={
                      <FlagIcon
                        sx={{ mr: 1, color: "text.secondary", fontSize: 20 }}
                      />
                    }
                  >
                    <MenuItem value="low">🟢 低</MenuItem>
                    <MenuItem value="medium">🟡 中</MenuItem>
                    <MenuItem value="high">🔴 高</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="截止日期"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  fullWidth
                  slotProps={{
                    inputLabel: { shrink: true },
                    input: {
                      startAdornment: (
                        <CalendarIcon
                          sx={{ mr: 1, color: "text.secondary", fontSize: 20 }}
                        />
                      ),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<AddIcon />}
                  sx={{
                    mt: 1,
                    py: 1.5,
                    background:
                      "linear-gradient(135deg, #6C63FF 0%, #8B83FF 100%)",
                    "&:hover": {
                      background:
                        "linear-gradient(135deg, #5A52E0 0%, #7B73FF 100%)",
                    },
                  }}
                >
                  新增任務
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Fade>
    </Container>
  );
}
