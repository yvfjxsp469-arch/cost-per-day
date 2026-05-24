import { useItems } from "./hooks/useItems";
import AddItemForm from "./components/AddItemForm";
import ItemList from "./components/ItemList";
import "./App.css";

export default function App() {
  const { items, addItem, deleteItem } = useItems();

  return (
    <div className="app">
      <header className="app-header">
        <h1>CostPerDay</h1>
        <p className="subtitle">记录每件物品的日均持有成本</p>
      </header>
      <main className="app-main">
        <AddItemForm onAdd={addItem} />
        <ItemList items={items} onDelete={deleteItem} />
      </main>
    </div>
  );
}
