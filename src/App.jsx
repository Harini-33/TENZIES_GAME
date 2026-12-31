
import { useState, useEffect } from "react";
import Die from "./Die";
import "./App.css";

// Generate random number
function generateDie() {
  return {
    id: Math.random(),
    value: Math.ceil(Math.random() * 6),
    isHeld: false
  };
}

// Generate 10 dice
function generateAllNewDice() {
  return Array.from({ length: 10 }, generateDie);
}

function App() {

  const [dice, setDice] = useState(generateAllNewDice);

  const [tenzies, setTenzies] = useState(false);

  // Check whether player won
  useEffect(() => {

    const allHeld = dice.every(die => die.isHeld);

    const firstValue = dice[0].value;

    const allSameValue = dice.every(
      die => die.value === firstValue
    );

    if (allHeld && allSameValue) {
      setTenzies(true);
    }

  }, [dice]);

  // Hold or release a die
  function holdDice(id) {

    if (tenzies) return;

    setDice(oldDice =>
      oldDice.map(die =>
        die.id === id
          ? { ...die, isHeld: !die.isHeld }
          : die
      )
    );
  }

  // Roll unheld dice
  function rollDice() {

    if (tenzies) {

      setDice(generateAllNewDice());
      setTenzies(false);

    } else {

      setDice(oldDice =>
        oldDice.map(die =>
          die.isHeld ? die : generateDie()
        )
      );

    }
  }

  // Create dice components
  const diceElements = dice.map(die => (
    <Die
      key={die.id}
      value={die.value}
      isHeld={die.isHeld}
      hold={() => holdDice(die.id)}
    />
  ));

  return (

    <main className="game-container">

      <h1>Tenzies</h1>

      <p className="instructions">
        Roll until all dice are the same.
        Click each die to freeze it at its current value
        between rolls.
      </p>

      <div className="dice-container">
        {diceElements}
      </div>

      {tenzies && (
        <h2 className="win-message">
          🎉 You Won! 🎉
        </h2>
      )}

      <button
        className="roll-button"
        onClick={rollDice}
      >
        {tenzies ? "New Game" : "Roll"}
      </button>

    </main>

  );
}

export default App;
