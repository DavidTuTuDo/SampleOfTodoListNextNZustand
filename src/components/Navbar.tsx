"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  Chip,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import {
  Home as HomeIcon,
  Add as AddIcon,
  History as HistoryIcon,
  Search as SearchIcon,
  AdminPanelSettings as AdminIcon,
  Menu as MenuIcon,
  Logout as LogoutIcon,
} from "@mui/icons-material";
import { useAuthStore } from "@/store/authStore";
import theme from "@/theme/theme";

const navItems = [
  { label: "未完成任務", path: "/", icon: <HomeIcon /> },
  { label: "新增任務", path: "/append", icon: <AddIcon /> },
  { label: "歷史任務", path: "/history", icon: <HistoryIcon /> },
  { label: "搜尋任務", path: "/search", icon: <SearchIcon /> },
];

const Navbar: React.FC = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { user, appUser, signOut } = useAuthStore();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const handleMenuOpen = (e: React.MouseEvent<HTMLElement>) =>
    setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const navigate = (path: string) => {
    router.push(path);
    setDrawerOpen(false);
  };

  const allItems = [
    ...navItems,
    ...(appUser?.role === "admin"
      ? [{ label: "管理後台", path: "/administrator", icon: <AdminIcon /> }]
      : []),
  ];

  return (
    <>
      <AppBar position="fixed" elevation={0}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* Logo */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              cursor: "pointer",
            }}
            onClick={() => navigate("/")}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: "linear-gradient(135deg, #6C63FF, #FF6584)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              ✓
            </Box>
            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                background: "linear-gradient(135deg, #E8E8F0, #6C63FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              TaskFlow
            </Typography>
          </Box>

          {/* Desktop Nav */}
          {!isMobile && (
            <Box sx={{ display: "flex", gap: 0.5 }}>
              {allItems.map((item) => (
                <Button
                  key={item.path}
                  startIcon={item.icon}
                  onClick={() => navigate(item.path)}
                  sx={{
                    color:
                      pathname === item.path
                        ? "primary.main"
                        : "text.secondary",
                    borderRadius: 2,
                    px: 2,
                    position: "relative",
                    "&::after": pathname === item.path
                      ? {
                          content: '""',
                          position: "absolute",
                          bottom: 4,
                          left: "50%",
                          transform: "translateX(-50%)",
                          width: "60%",
                          height: 2,
                          borderRadius: 1,
                          background:
                            "linear-gradient(90deg, #6C63FF, #FF6584)",
                        }
                      : {},
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* User area */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {isMobile && (
              <IconButton
                onClick={() => setDrawerOpen(true)}
                sx={{ color: "text.primary" }}
              >
                <MenuIcon />
              </IconButton>
            )}

            {user && (
              <>
                {appUser?.role === "admin" && (
                  <Chip
                    label="Admin"
                    size="small"
                    sx={{
                      background:
                        "linear-gradient(135deg, #FFB830, #FF6584)",
                      fontWeight: 700,
                      color: "#fff",
                      fontSize: "0.7rem",
                    }}
                  />
                )}
                <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
                  <Avatar
                    src={user.photoURL ?? ""}
                    alt={user.displayName ?? ""}
                    sx={{
                      width: 36,
                      height: 36,
                      border: "2px solid rgba(108, 99, 255, 0.5)",
                    }}
                  />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  slotProps={{
                    paper: {
                      sx: {
                        mt: 1.5,
                        minWidth: 200,
                        background: "rgba(19, 23, 64, 0.95)",
                        backdropFilter: "blur(20px)",
                        border: "1px solid rgba(108, 99, 255, 0.2)",
                      },
                    },
                  }}
                >
                  <Box sx={{ px: 2, py: 1 }}>
                    <Typography variant="subtitle2">
                      {user.displayName}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {user.email}
                    </Typography>
                  </Box>
                  <Divider sx={{ borderColor: "rgba(108, 99, 255, 0.15)" }} />
                  <MenuItem
                    onClick={() => {
                      handleMenuClose();
                      signOut();
                    }}
                  >
                    <LogoutIcon sx={{ mr: 1, fontSize: 18 }} />
                    登出
                  </MenuItem>
                </Menu>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        slotProps={{
          paper: {
            sx: {
              width: 260,
              background: "rgba(10, 14, 39, 0.97)",
              backdropFilter: "blur(20px)",
              borderRight: "1px solid rgba(108, 99, 255, 0.15)",
            },
          },
        }}
      >
        <Box sx={{ pt: 2, pb: 1, px: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }} color="primary">
            TaskFlow
          </Typography>
        </Box>
        <Divider sx={{ borderColor: "rgba(108, 99, 255, 0.15)" }} />
        <List>
          {allItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                selected={pathname === item.path}
                sx={{
                  "&.Mui-selected": {
                    backgroundColor: "rgba(108, 99, 255, 0.15)",
                    borderRight: "3px solid #6C63FF",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "primary.main", minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
};

export default Navbar;
