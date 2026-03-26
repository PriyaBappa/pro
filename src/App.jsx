import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useMemo, useState } from "react";
import "./App.css";

// -------------------- DATA --------------------
const DATA = {
  frontend: [
    { id: 1, title: "React Guide", author: "John", file: "/books/react.pdf" },
    { id: 2, title: "HTML & CSS", author: "Alice", file: "/books/html-css.pdf" },
    { id: 3, title: "JavaScript ES6", author: "Bob", file: "/books/js.pdf" }
  ],
  backend: [
    { id: 4, title: "Node.js", author: "Mike", file: "/books/node.pdf" },
    { id: 5, title: "Express.js", author: "Sara", file: "/books/express.pdf" }
  ],
  ai: [
    { id: 6, title: "Machine Learning", author: "David", file: "/books/ml.pdf" },
    { id: 7, title: "Deep Learning", author: "Anna", file: "/books/dl.pdf" }
  ]
};

// -------------------- SIDEBAR --------------------
function Sidebar() {
  return (
    <div className="sidebar">
      <h2>📚 E-Book</h2>
      <NavLink to="/" end>
  🏠 Home
</NavLink>

<NavLink to="/frontend">
  💻 Frontend
</NavLink>

<NavLink to="/backend">
  🖥 Backend
</NavLink>

<NavLink to="/ai">
  🤖 AI
</NavLink>
    </div>
  );
}

// -------------------- HEADER --------------------
function Header({ search, setSearch }) {
  return (
    <div className="header">
      <h1>Dashboard</h1>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search books..."
      />
    </div>
  );
}

// -------------------- BOOK CARD --------------------
function BookCard({ title, author, file }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{author}</p>
      <a href={file} download>
        <button>Download</button>
      </a>
    </div>
  );
}

// -------------------- BOOK LIST --------------------
function BookList({ books, search }) {
  const filtered = useMemo(() => {
    return books.filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [books, search]);

  if (filtered.length === 0) {
    return <p>No books found</p>;
  }

  return (
    <div className="grid">
      {filtered.map((book) => (
        <BookCard key={book.id} {...book} />
      ))}
    </div>
  );
}

// -------------------- PAGES --------------------
function Home() {
  return <h2>Welcome 👋 Select a category from sidebar</h2>;
}

function Frontend({ search }) {
  return (
    <div>
      <h2>Frontend Books</h2>
      <BookList books={DATA.frontend} search={search} />
    </div>
  );
}

function Backend({ search }) {
  return (
    <div>
      <h2>Backend Books</h2>
      <BookList books={DATA.backend} search={search} />
    </div>
  );
}

function AI({ search }) {
  return (
    <div>
      <h2>AI Books</h2>
      <BookList books={DATA.ai} search={search} />
    </div>
  );
}

// -------------------- MAIN APP --------------------
export default function App() {
  const [search, setSearch] = useState("");

  return (
    <Router>
      <div className="app">
        <Sidebar />

        <div className="content">
          <Header search={search} setSearch={setSearch} />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/frontend" element={<Frontend search={search} />} />
            <Route path="/backend" element={<Backend search={search} />} />
            <Route path="/ai" element={<AI search={search} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}