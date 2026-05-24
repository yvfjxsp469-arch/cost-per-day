import type { Item } from "../types";
import ItemCard from "./ItemCard";

interface Props {
  items: Item[];
  onDelete: (id: string) => void;
}

export default function ItemList({ items, onDelete }: Props) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>还没有物品</p>
        <p className="empty-hint">点击上方按钮添加你的第一个物品</p>
      </div>
    );
  }

  const sorted = [...items].sort(
    (a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()
  );

  return (
    <div className="item-list">
      {sorted.map((item) => (
        <ItemCard key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  );
}
