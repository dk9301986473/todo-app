import { useState, useEffect } from "react";

const FILTERS = ["ALL", "ACTIVE", "DONE"];

export default function App() {
    const [todos, setTodos] = useState([
        { id: 1, text: "Set up Coolify on VPS", done: true },
        { id: 2, text: "Configure UFW firewall", done: false },
        { id: 3, text: "Whitelist Cloudflare IPs", done: false },
    ]);
    const [input, setInput] = useState("");
    const [filter, setFilter] = useState("ALL");
    const [animatingId, setAnimatingId] = useState(null);

    const add = () => {
        const trimmed = input.trim();
        if (!trimmed) return;
        setTodos([...todos, { id: Date.now(), text: trimmed, done: false }]);
        setInput("");
    };

    const toggle = (id) => {
        setAnimatingId(id);
        setTimeout(() => setAnimatingId(null), 400);
        setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    };

    const remove = (id) => {
        setTodos(todos.filter((t) => t.id !== id));
    };

    const clearDone = () => setTodos(todos.filter((t) => !t.done));

    const filtered = todos.filter((t) => {
        if (filter === "ACTIVE") return !t.done;
        if (filter === "DONE") return t.done;
        return true;
    });

    const remaining = todos.filter((t) => !t.done).length;

    return (
        <div className="app">
            <div className="container">
                <header>
                    <div className="title-block">
                        <span className="label">TASK MANAGER</span>
                        <h1>TODO<span className="dot">.</span></h1>
                    </div>
                    <div className="stats">
                        <div className="stat">
                            <span className="stat-num">{remaining}</span>
                            <span className="stat-label">remaining</span>
                        </div>
                        <div className="stat">
                            <span className="stat-num">{todos.filter(t => t.done).length}</span>
                            <span className="stat-label">done</span>
                        </div>
                    </div>
                </header>

                <div className="input-row">
                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && add()}
                        placeholder="Add a new task..."
                        className="task-input"
                    />
                    <button onClick={add} className="add-btn">ADD</button>
                </div>

                <div className="filter-row">
                    {FILTERS.map((f) => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`filter-btn ${filter === f ? "active" : ""}`}
                        >
                            {f}
                        </button>
                    ))}
                    {todos.some(t => t.done) && (
                        <button onClick={clearDone} className="clear-btn">CLEAR DONE</button>
                    )}
                </div>

                <ul className="todo-list">
                    {filtered.length === 0 && (
                        <li className="empty">No tasks here.</li>
                    )}
                    {filtered.map((todo) => (
                        <li
                            key={todo.id}
                            className={`todo-item ${todo.done ? "done" : ""} ${animatingId === todo.id ? "pop" : ""}`}
                        >
                            <button className="check-btn" onClick={() => toggle(todo.id)}>
                                <span className="checkbox">{todo.done ? "✓" : ""}</span>
                            </button>
                            <span className="todo-text">{todo.text}</span>
                            <button className="del-btn" onClick={() => remove(todo.id)}>✕</button>
                        </li>
                    ))}
                </ul>

                <footer>
                    <span>Built with React · Deployed on Coolify</span>
                </footer>
            </div>
        </div>
    );
}