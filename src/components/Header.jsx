import React from "react";
import { Typography, Divider } from "@mui/material";

export default function Header() {
  return (
    <div className="text-center mb-4">
      <Typography variant="h3" gutterBottom color="primary">
        🕹️ Jogo da Velha
      </Typography>
      <Divider />
    </div>
  );
}
