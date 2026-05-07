"use client";

import React from "react";
import { Box, Typography, Button, Fade } from "@mui/material";
import GoogleIcon from "@mui/icons-material/Google";
import { useAuthStore } from "@/store/authStore";

const SplashScreen: React.FC = () => {
  const { signInWithGoogle } = useAuthStore();

  return (
    <Fade in timeout={1000}>
      <Box
        sx={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `
            linear-gradient(
              135deg,
              rgba(10, 14, 39, 0.75) 0%,
              rgba(19, 23, 64, 0.65) 100%
            )
          `,
          /* Landscape background image — replace this URL with your own */
          "&::before": {
            content: '""',
            position: "absolute",
            inset: 0,
            zIndex: -1,
            backgroundImage:
              'url("/splash.png")',
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.5)",
          },
        }}
      >
        {/* Animated glow */}
        <Box
          sx={{
            position: "absolute",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(108,99,255,0.25) 0%, transparent 70%)",
            animation: "pulse-glow 3s ease-in-out infinite",
            "@keyframes pulse-glow": {
              "0%, 100%": { transform: "scale(1)", opacity: 0.6 },
              "50%": { transform: "scale(1.2)", opacity: 1 },
            },
          }}
        />

        <Box
          sx={{
            position: "relative",
            textAlign: "center",
            px: 4,
            py: 6,
            borderRadius: 4,
            backdropFilter: "blur(30px)",
            background: "rgba(19, 23, 64, 0.5)",
            border: "1px solid rgba(108, 99, 255, 0.25)",
            maxWidth: 480,
            width: "90%",
            boxShadow: "0 25px 60px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Logo / Title */}
          <Box
            sx={{
              width: 72,
              height: 72,
              borderRadius: "18px",
              background: "linear-gradient(135deg, #6C63FF, #FF6584)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mx: "auto",
              mb: 3,
              fontSize: 36,
              boxShadow: "0 8px 24px rgba(108, 99, 255, 0.4)",
            }}
          >
            ✓
          </Box>

          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              background: "linear-gradient(135deg, #E8E8F0, #6C63FF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1.5,
            }}
          >
            TaskFlow
          </Typography>

          <Typography
            variant="body1"
            sx={{ color: "text.secondary", mb: 4, fontSize: "1.1rem" }}
          >
            高效任務管理，讓工作更有條理
          </Typography>

          <Button
            variant="contained"
            size="large"
            startIcon={<GoogleIcon />}
            onClick={signInWithGoogle}
            sx={{
              py: 1.5,
              px: 5,
              fontSize: "1rem",
              background: "linear-gradient(135deg, #6C63FF 0%, #8B83FF 100%)",
              "&:hover": {
                background: "linear-gradient(135deg, #5A52E0 0%, #7B73FF 100%)",
              },
            }}
          >
            使用 Google 帳號登入
          </Button>
        </Box>

        <Typography
          variant="caption"
          sx={{
            position: "absolute",
            bottom: 24,
            color: "rgba(255,255,255,0.4)",
            fontSize: "0.75rem",
          }}
        >
          照片來自 Unsplash — 之後可替換
        </Typography>
      </Box>
    </Fade>
  );
};

export default SplashScreen;
