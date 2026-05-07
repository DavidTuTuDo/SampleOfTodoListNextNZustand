"use client";

import React from "react";
import {
  Box,
  Container,
  Typography,
  Divider,
  IconButton,
  Link,
} from "@mui/material";
import {
  Phone as PhoneIcon,
  Email as EmailIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        mt: "auto",
        pt: 4,
        pb: 3,
        background:
          "linear-gradient(180deg, transparent 0%, rgba(10, 14, 39, 0.9) 40%)",
        borderTop: "1px solid rgba(108, 99, 255, 0.1)",
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 4,
          }}
        >
          {/* Company Info */}
          <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
              <BusinessIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                TaskFlow 有限公司
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 300 }}>
              高效任務管理平台，助您輕鬆掌握每一項工作。
            </Typography>
          </Box>

          {/* Contact */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              聯絡我們
            </Typography>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <PhoneIcon sx={{ fontSize: 16, color: "text.secondary" }} />
              <Typography variant="body2" color="text.secondary">
                +886-2-1234-5678
              </Typography>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
              <EmailIcon sx={{ fontSize: 16, color: "text.secondary" }} />
              <Link
                href="mailto:contact@taskflow.com"
                color="text.secondary"
                underline="hover"
                variant="body2"
              >
                contact@taskflow.com
              </Link>
            </Box>
          </Box>

          {/* Address */}
          <Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
              公司地址
            </Typography>
            <Typography variant="body2" color="text.secondary">
              台北市信義區信義路五段7號
            </Typography>
            <Typography variant="body2" color="text.secondary">
              營業時間：週一至週五 09:00 - 18:00
            </Typography>
          </Box>
        </Box>

        <Divider
          sx={{ my: 3, borderColor: "rgba(108, 99, 255, 0.1)" }}
        />

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", textAlign: "center" }}
        >
          © {new Date().getFullYear()} TaskFlow 有限公司. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
