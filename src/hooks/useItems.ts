import { useState, useEffect, useCallback } from "react";
import type { Item } from "../types";

const STORAGE_KEY = "costperday-items";

function loadItems(): Item[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useItems() {
  const [items, setItems] = useState<Item[]>(loadItems);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback(
    (name: string, purchaseDate: string, purchasePrice: number) => {
      const newItem: Item = {
        id: crypto.randomUUID(),
        name,
        purchaseDate,
        purchasePrice,
      };
      setItems((prev) => [newItem, ...prev]);
    },
    []
  );

  const deleteItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { items, addItem, deleteItem };
}
