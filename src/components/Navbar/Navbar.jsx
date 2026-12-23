import { AppBar, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Link } from "react-router";

import useThemeStore from "../../store/useThemeStore";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useAuthStore } from "../../store/useAuthSotre";
import { useLanguageStore } from "../../store/useLanguageStore";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);

  const { t } = useTranslation();

  return (
    <AppBar position="static">
      <Toolbar sx={{ flexGrow: 1 }}>

        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{ textDecoration: "none", color: "inherit" }}
        >
          KaShop
        </Typography>

        <IconButton onClick={toggleMode} color="inherit">
          {mode === "dark"
            ? <DarkModeIcon />
            : <LightModeOutlinedIcon />}
        </IconButton>

        <Button color="inherit" onClick={toggleLanguage}>
          {t("nav.switchLanguage")}
        </Button>

        <Box sx={{ flexGrow: 1 }} />

        <Button color="inherit" component={Link} to="/">
          {t("nav.home")}
        </Button>

        <Button color="inherit" component={Link} to="/cart">
          {t("nav.cart")}
        </Button>

        {token ? (
          <Button color="inherit" onClick={logout}>
            {t("nav.logout")}
          </Button>
        ) : (
          <>
            <Button color="inherit" component={Link} to="/login">
              {t("nav.login")}
            </Button>

            <Button color="inherit" component={Link} to="/register">
              {t("nav.register")}
            </Button>
          </>
        )}

      </Toolbar>
    </AppBar>
  );
}