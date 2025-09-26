import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import Cell from "./Cell";
import History from "./History";
import { Card, CardContent, Typography } from "@mui/material";

export default function GameBoard() {

  const [history, setHistory] = useState([Array(9).fill(null)]);

  const [currentMove, setCurrentMove] = useState(0);

  // O jogador atual (X ou O) é derivado do número da jogada
  const isXNext = currentMove % 2 === 0;
  // O tabuleiro exibido é o tabuleiro da jogada atual no histórico
  const currentBoard = history[currentMove];

  function handlePlay(nextBoard) {
    // Ao fazer uma nova jogada, atualizamos o histórico a partir do ponto atual
    const nextHistory = [...history.slice(0, currentMove + 1), nextBoard];
    setHistory(nextHistory);
    // E avançamos para a nova jogada
    setCurrentMove(nextHistory.length - 1);
  }

  function handleClick(index) {
    // Verifica se a célula já foi clicada ou se o jogo já tem um vencedor
    if (currentBoard[index] || calculateWinner(currentBoard)) {
      return;
    }

    const newBoard = currentBoard.slice();
    newBoard[index] = isXNext ? "X" : "O";
    handlePlay(newBoard); // Chama a nova função para atualizar o estado
  }

  function jumpTo(nextMove) {
    // Permite pular para uma jogada específica no histórico
    setCurrentMove(nextMove);
  }

  function resetGame() {
    // Reseta para o estado inicial
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
  }

  const winner = calculateWinner(currentBoard);
  let status;
  if (winner) {
    status = `🏆 Vencedor: ${winner}`;
  } else if (currentMove === 9) {
    status = "😐 Empate!";
  } else {
    status = `👉 Próximo: ${isXNext ? "X" : "O"}`;
  }

  return (
    <Card sx={{ maxWidth: 640, margin: "auto", boxShadow: 4 }}>
      <CardContent>
        <Typography variant="h5" align="center" gutterBottom>
          {status}
        </Typography>

        <div className="d-flex flex-column align-items-center">
          {[0, 3, 6].map((rowIdx) => (
            <Row key={rowIdx} className="justify-content-center">
              {[0, 1, 2].map((colIdx) => {
                const idx = rowIdx + colIdx;
                return (
                  <Col xs="auto" key={idx}>
                    <Cell value={currentBoard[idx]} onClick={() => handleClick(idx)} />
                  </Col>
                );
              })}
            </Row>
          ))}
        </div>

        {/* Passamos o histórico completo e a função jumpTo para o componente History */}
        <History history={history} onJump={jumpTo} onReset={resetGame} />
      </CardContent>
    </Card>
  );
}

function calculateWinner(squares) {
  const combos = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  for (let [a, b, c] of combos) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}