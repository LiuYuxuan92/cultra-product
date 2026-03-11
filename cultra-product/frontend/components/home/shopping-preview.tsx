import type { HomeData } from '@/mock/home';

type ShoppingPreviewProps = {
  shoppingList: HomeData['shoppingList'];
};

export function ShoppingPreview({ shoppingList }: ShoppingPreviewProps) {
  return (
    <article className="simpleCard">
      <div className="cardTitle">{shoppingList.title}</div>
      {shoppingList.items.map((item) => (
        <label key={item.label} className="checkRow">
          <input type="checkbox" defaultChecked={item.checked} />
          <span>{item.label}</span>
        </label>
      ))}
      <div className="shoppingNote">{shoppingList.note}</div>
    </article>
  );
}
