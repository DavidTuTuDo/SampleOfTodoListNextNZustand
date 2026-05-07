"use client";

import React, { useEffect } from "react";
import { ThemeProvider, CssBaseline, Box } from "@mui/material";
import theme from "@/theme/theme";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlobalLoading from "@/components/GlobalLoading";
import NotificationBar from "@/components/NotificationBar";
import SplashScreen from "@/components/SplashScreen";
import { useAuthStore } from "@/store/authStore";

export default function Template({ children }: { children: React.ReactNode }) {
  const { user, isInitialized, initAuth } = useAuthStore();

  useEffect(() => {
    const unsubscribe = initAuth();
    return () => unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalLoading />
      <NotificationBar />

      {!isInitialized ? (
        /* Loading state — show splash as well */
        <SplashScreen />
      ) : !user ? (
        /* Not authenticated — show splash with login */
        <SplashScreen />
      ) : (
        /* Authenticated */
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
          }}
        >
          <Navbar />
          <Box
            component="main"
            sx={{
              flexGrow: 1,
              pt: { xs: 9, md: 10 },
              pb: 4,
              px: { xs: 2, md: 3 },
            }}
            className="page-enter"
          >
            {children}
          </Box>
          <Footer />
        </Box>
      )}
    </ThemeProvider>
  );
}
