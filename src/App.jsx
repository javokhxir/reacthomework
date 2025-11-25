import React from "react";
import "./App.css";
import Card from "./components/CARD";
import Button from "./components/button";

function App() {
  return (
    <div className="container">
      <div className="cards">
        <Card
          title="Title 1"
          text="Text1"
          img="https://picsum.photos/300/400"
        />
        <Card
          title="Title 2"
          text="Text2"
          img="https://picsum.photos/300/401"
        />
        <Card
          title="Title 3"
          text="Text3"
          img="https://picsum.photos/300/402"
        />
      </div>

      <Button
        text="Submit"
        bg="green"
        color="white"
        onClick={() => alert("Submit bosildi")}
      />
      <Button
        text="Cancel"
        bg="red"
        color="white"
        onClick={() => alert("Cancel bosildi")}
      />
    </div>
  );
}

export default App;
