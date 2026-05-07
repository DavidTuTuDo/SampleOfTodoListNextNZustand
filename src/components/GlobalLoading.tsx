"use client";

import React from "react";
import { LinearProgress, Box } from "@mui/material";
import { useLoadingStore } from "@/store/loadingStore";

const GlobalLoading: React.FC = () => {
  const { isLoading } = useLoadingStore();

  if (!isLoading) return null;

  return (
    <Box
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        "& .MuiLinearProgress-bar": {
          background: "linear-gradient(90deg, #6C63FF, #FF6584, #00D9A6)",
          backgroundSize: "200% 100%",
          animation: "gradient-shift 2s ease infinite",
        },
        "@keyframes gradient-shift": {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
      }}
    >
      <LinearProgress />
    </Box>
  );
};

export default GlobalLoading;
