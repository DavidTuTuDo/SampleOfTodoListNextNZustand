"use client";

import React from "react";
import { Snackbar, Alert, Slide, SlideProps } from "@mui/material";
import { useNotificationStore } from "@/store/notificationStore";

function SlideTransition(props: SlideProps) {
  return <Slide {...props} direction="up" />;
}

const NotificationBar: React.FC = () => {
  const { notifications, closeNotification } = useNotificationStore();

  return (
    <>
      {notifications.map((notif, index) => (
        <Snackbar
          key={notif.id}
          open={notif.open}
          autoHideDuration={5000}
          onClose={() => closeNotification(notif.id)}
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          slots={{ transition: SlideTransition }}
          sx={{
            mb: index * 7,
          }}
        >
          <Alert
            onClose={() => closeNotification(notif.id)}
            severity={notif.severity}
            variant="filled"
            sx={{
              width: "100%",
              borderRadius: 2,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
              backdropFilter: "blur(12px)",
            }}
          >
            {notif.message}
          </Alert>
        </Snackbar>
      ))}
    </>
  );
};

export default NotificationBar;
