import React from "react";
import { Button, Typography, Stack } from "@mui/material";

export default function History({ history, onJump, onReset }) {
  const moves = history.map((step, move) => {
    let description;
    if (move > 0) {
      description = `Ir para a jogada #${move}`;
    } else {
      description = "Ir para o início do jogo";
    }

    return (
      <li key={move} className="mb-2">
        <Button variant="text" size="small" onClick={() => onJump(move)}>
          {description}
        </Button>
      </li>
    );
  });

  return (
    <div className="mt-4 text-center">
      <Typography variant="h6" gutterBottom>Histórico de jogadas</Typography>
      <ol className="list-unstyled">
        {moves}
      </ol>
      <Stack direction="row" justifyContent="center" spacing={2} className="mt-2">
        <Button variant="contained" color="secondary" onClick={onReset}>
          Reiniciar Jogo
        </Button>
      </Stack>
    </div>
  );
}