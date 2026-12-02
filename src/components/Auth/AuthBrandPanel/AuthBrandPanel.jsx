import { Box, Typography } from "@mui/material";
import AuthLogo from "../AuthLogo/AuthLogo";
import boxes from "../../../assets/boxes.webp";

export default function AuthBrandPanel({ title, description, image = boxes }) {
  return (
    <Box
      sx={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        p: 5,
        bgcolor: (theme) => theme.palette.mode === "dark" ? "#173b38" : "#E6F4F1",
        color: (theme) => theme.palette.mode === "dark" ? "#fff" : "#003733",
      }}
    >
      <AuthLogo />

      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 3,
          width: "100%",
          maxWidth: 400,
          mx: "auto",
        }}
      >
        <Box
          component="img"
          src={image}
          alt=""
          sx={{
            width: "100%",
            maxWidth: 320,
            height: "auto",
            objectFit: "contain",
            borderRadius: 2,
          }}
        />

        <Box>
          <Typography
            variant="h5"
            component="h2"
            sx={{ fontWeight: 700, lineHeight: 1.2, textWrap: "balance" }}
          >
            {title}
          </Typography>
          <Typography
            sx={{ mt: 1, lineHeight: 1.6, textWrap: "balance" }}
          >
            {description}
          </Typography>
        </Box>
      </Box>

      <Typography variant="caption">
        © 2026 Shoply Commerce Inc. All rights reserved.
      </Typography>
    </Box>
  );
}