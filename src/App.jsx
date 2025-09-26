import React from "react";
import Header from "./components/Header";
import GameBoard from "./components/GameBoard";
import { Container } from "react-bootstrap";

export default function App() {
  return (
    <Container className="mt-4">
      <Header />
      <GameBoard />
    </Container>
  );
}
