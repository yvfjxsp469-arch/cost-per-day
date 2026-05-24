import { useState, type FormEvent } from "react";

interface Props {
  onAdd: (name: string, date: string, price: number) => void;
}

export default function AddItemForm({ onAdd }: Props) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [price, setPrice] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !date || !price) return;
    onAdd(name.trim(), date, Number(price));
    setName("");
    setDate(new Date().toISOString().slice(0, 10));
    setPrice("");
    setOpen(false);
  }

  if (!open) {
    return (
      <button className="add-btn" onClick={() => setOpen(true)}>
        + 添加物品
      </button>
    );
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">物品名称</label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="例如：iPhone 15 Pro"
          autoFocus
          required
        />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="date">购买日期</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <div className="form-field">
          <label htmlFor="price">购买金额 (元)</label>
          <input
            id="price"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            step="0.01"
            min="0.01"
            required
          />
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-primary">
          保存
        </button>
        <button type="button" className="btn-cancel" onClick={() => setOpen(false)}>
          取消
        </button>
      </div>
    </form>
  );
}
