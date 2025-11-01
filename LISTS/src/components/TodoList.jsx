import React, { useState, useEffect } from "react";
import "./App.css";

export default function TodoList() {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("todos")) || [];
    } catch {
      return [];
    }
  });
  const [text, setText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(items));
  }, [items]);

  const add = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), text: text.trim(), done: false },
    ]);
    setText("");
  };

  const toggle = (id) =>
    setItems((prev) => prev.map(i => i.id === id ? { ...i, done: !i.done } : i));

  const remove = (id) => setItems((prev) => prev.filter(i => i.id !== id));

  return (
    <div className="container">
      <form className="form" onSubmit={add}>
        <h2 className="title">Todos</h2>
        <input
          className="input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo"
        />
        <button className="button" type="submit">Add</button>

        <ul>
          {items.map(item => (
            <li key={item.id}>
              <label>
                <input type="checkbox" checked={item.done} onChange={() => toggle(item.id)} />
                <span style={{ textDecoration: item.done ? "line-through" : "none", marginLeft: 8 }}>
                  {item.text}
                </span>
              </label>
              <button onClick={() => remove(item.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </form>
    </div>
  );
}