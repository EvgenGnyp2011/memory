import Card from "./Card";

export default function Grid({ cards, openedItems, finishedItems, onCardClick, onCardReset, }) {
  const items = cards.map((item) => (
    <Card
      key={item.id}
      item={item}
      isOpened={openedItems.includes(item.id)}
      isFinished={finishedItems.includes(item.id)}
      onCardClick={onCardClick}
    />
  ));

  return (
    <>
      <button className="reset-button" type="button" onClick={onCardReset}>
        Закрити всі
      </button>
      <ul className="cards">{items}</ul>
    </>
  );
}