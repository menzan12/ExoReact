import React from "react";
import { Card, Container } from "react-bootstrap";
import Name from "./components/Name";
import Price from "./components/Price";
import Description from "./components/Description";
import Image from "./components/Image";

const firstName = "Kader"; // Laisse "" si tu veux tester le cas "Hello there"

function App() {
  return (
    <Container className="d-flex flex-column align-items-center mt-5">
      <Card style={{ width: "22rem" }} className="shadow-lg border-0">
        <Card.Body className="text-center">
          <Image />
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      <div className="mt-4 text-center">
        <h3>Hello, {firstName ? firstName : "there"} !</h3>

        {firstName && (
          <img
            src="https://cdn-icons-png.flaticon.com/512/4333/4333609.png"
            alt="Hello icon"
            style={{ width: "100px", marginTop: "15px" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;
