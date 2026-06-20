import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useMemo, useState } from "react";
import "./App.css";
import Login from "./login.jsx";
import { useLocation, useNavigate } from "react-router-dom";
import Course from "./course.jsx";


// -------------------- DATA --------------------
const DATA = {
  frontend: [
    { id: 1, title: "React Guide", author: "John", file: "/books/react.pdf" },
    { id: 2, title: "HTML & CSS", author: "Alice", file: "/books/html-css.pdf" },
    { id: 3, title: "JavaScript ES6", author: "Bob", file: "/books/js.pdf" }
  ],
  backend: [
    { id: 4, title: "Node.js", author: "Mike", file: "/books/node.pdf" },
    { id: 5, title: "Express.js", author: "Sara", file: "/books/express.pdf" },
    { id: 6, title: "Python", author: "Bob", file: "/books/python.pdf" },
    { id: 7, title: "Java", author: "Jenny", file: "/books/java.pdf" }
  ],
  ai: [
    { id: 8, title: "Machine Learning", author: "David", file: "/books/ml.pdf" },
    { id: 9, title: "Deep Learning", author: "Anna", file: "/books/dl.pdf" },
    { id: 10, title: "Natural Language Processsing(NLP)", author: "Lara", file: "/books/nlp.pdf" }
  ]
};

// -------------------- SIDEBAR --------------------
function Sidebar({ user }) {
  return (
    <div className="sidebar">
      <h2>📚 E-Book</h2>

      <NavLink to="/">🏠 Home</NavLink>
      <NavLink to="/frontend">💻 Frontend</NavLink>

      {/* Admin only */}
      {user?.role === "admin" && (
        <NavLink to="/backend">🖥 Backend</NavLink>
      )}

      <NavLink to="/ai">🤖 AI</NavLink>
      <NavLink to="/courses">📘 Courses</NavLink>
      <NavLink to="/login">Login</NavLink>
  
    </div>
  );
}
// -------------------- HEADER --------------------
function Header({ search, setSearch, setUser }) {
  const navigate = useNavigate();

  return (
    <div className="header">
      <h1>Dashboard</h1>

      <input
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          navigate("/courses"); // important
        }}
        placeholder="🔍︎Search books..."
      />
      <button
        onClick={() => {
        setUser(null);
        localStorage.removeItem("user");
      }}
      >
      Logout
      </button>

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
 
  return (
    <Router>
      <MainApp />
    </Router>
  );
}

function MainApp() {
  const [search, setSearch] = useState("");
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const [user, setUser] = useState(() => {
  return JSON.parse(localStorage.getItem("user")) || null;
});
  const allBooks = [
  ...DATA.frontend,
  ...DATA.backend,
  ...DATA.ai
];

  return (
    <div className="app">

      {/* Hide Sidebar on login */}
      {!isLoginPage && <Sidebar user={user} />}

      <div className="content">

        {/* Hide Header on login */}
        {!isLoginPage && (
          <Header 
            search={search} 
            setSearch={setSearch} 
            setUser={setUser} 
          />
        )}

        <Routes>
          <Route path="/" element={user ? <Home /> : <Login setUser={setUser} />} />

  {/* Admin only */}
          <Route
          path="/backend"
          element={
          user ? (
          user.role === "admin" ? (
          <Backend search={search} />
          ) : (
          <h2>Access Denied ❌ (Admin Only)</h2>
          )
          ) : (
          <Login setUser={setUser} />
          )
          }
          />

  {/* All users */}
          <Route
          path="/frontend"
          element={user ? <Frontend search={search} /> : <Login setUser={setUser} />}
          />

          <Route
          path="/ai"
          element={user ? <AI search={search} /> : <Login setUser={setUser} />}
          />

          <Route path="/login" element={<Login setUser={setUser} />} />

          <Route
          path="/courses"
          element={<Course books={allBooks} search={search} />}
          />
      </Routes>
        
      </div>
    </div>
  );
}