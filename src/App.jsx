import { useState } from "react";
import Grid from "./components/Grid";
import { cards } from "./data/data";

export default function App() {
  const [openedItems, setOpenedItems] = useState([]);
  const finishedItems = ["5"];
  const [flipsCount, setFlipsCount] = useState(0);


  // Додаємо функцію з умовою для обробки кліку на картку
  const handleCardClick = (id) => {
    if (openedItems.includes(id)) {
      return;
    }
    setOpenedItems((items) => [...items, id]);
    setFlipsCount((count) => count + 1);
  };

  const handleReset = () => {
    setOpenedItems([]);
    setFinishedItems([]);
    setFlipsCount(0);
  };

  return (
    <section className="game">
      <h1 className="game-title">Ви під кібератакою</h1>
      <p className="stats">
        Відкрито карток: <b>{flipsCount}</b>
      </p>
      <Grid
        cards={cards}
        openedItems={openedItems}
        finishedItems={finishedItems}
        onCardClick={handleCardClick}
        onCardReset={handleReset}
      />
    </section>
  );
}