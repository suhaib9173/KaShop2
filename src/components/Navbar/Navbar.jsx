import { AppBar, Badge, Box, Button, IconButton, Toolbar, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router";
import PersonIcon from '@mui/icons-material/Person';
import useThemeStore from "../../store/useThemeStore";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useAuthStore } from "../../store/useAuthSotre";
import { useLanguageStore } from "../../store/useLanguageStore";
import { useTranslation } from "react-i18next";
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import useCart from "../../hooks/useCart";

export default function Navbar() {
  const navigate=useNavigate();
  const token = useAuthStore((state) => state.token);
  const logout = useAuthStore((state) => state.logout);
  const toggleMode = useThemeStore((state) => state.toggleMode);
  const mode = useThemeStore((state) => state.mode);
  const toggleLanguage = useLanguageStore((state) => state.toggleLanguage);
const{data}=useCart();
  const { t } = useTranslation();

  return (
    <AppBar position="sticky">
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

 <IconButton color="inherit" onClick={()=>navigate('/profile')}>
          <PersonIcon/>
        </IconButton>

        <Button color="inherit" component={Link} to="/">
          {t("nav.home")}
        </Button>
       


  
<IconButton  component={Link} to="/cart" color="inherit" aria-label="Shopping cart">
  <Badge badgeContent={data?.items?.length} color="error" max={99}>
    <ShoppingCartOutlinedIcon fontSize="small" />
  </Badge>
</IconButton>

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