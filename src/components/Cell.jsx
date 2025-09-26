import React from "react";
import { Button } from "@mui/material";

export default function Cell({ value, onClick }) {
  // Usando bootstrap-icons via classes para evitar dependências extra
  const content = value === "X" ? (
    <i className="bi bi-x-lg" style={{ fontSize: 32, color: "#b71c1c" }} />
  ) : value === "O" ? (
    <i className="bi bi-circle" style={{ fontSize: 28, color: "#0d47a1" }} />
  ) : (
    ""
  );

  return (
    <Button
      variant="outlined"
      onClick={onClick}
      sx={{
        width: 88,
        height: 88,
        margin: "6px",
        fontSize: 28,
        minWidth: 88
      }}
    >
      {content}
    </Button>
  );
}
