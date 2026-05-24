import type { Item } from "../types";
import { calcDaysOwned, calcDailyCost } from "../utils/calc";

interface Props {
  item: Item;
  onDelete: (id: string) => void;
}

export default function ItemCard({ item, onDelete }: Props) {
  const days = calcDaysOwned(item.purchaseDate);
  const daily = calcDailyCost(item.purchasePrice, days);

  return (
    <div className="item-card">
      <div className="item-header">
        <h3 className="item-name">{item.name}</h3>
        <button
          className="btn-delete"
          onClick={() => {
            if (window.confirm(`确定删除「${item.name}」？`)) {
              onDelete(item.id);
            }
          }}
          aria-label="删除"
        >
          ✕
        </button>
      </div>
      <div className="item-meta">
        <span className="meta-label">购买日期</span>
        <span>{item.purchaseDate}</span>
      </div>
      <div className="item-meta">
        <span className="meta-label">购买金额</span>
        <span>¥{item.purchasePrice.toFixed(2)}</span>
      </div>
      <div className="item-stats">
        <div className="stat">
          <span className="stat-value">{days}</span>
          <span className="stat-label">持有天数</span>
        </div>
        <div className="stat stat-highlight">
          <span className="stat-value">¥{daily}</span>
          <span className="stat-label">日均成本</span>
        </div>
      </div>
    </div>
  );
}
