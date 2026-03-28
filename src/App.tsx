import { useState, useEffect } from "react";
import "./App.css";

interface User {
  name: string;
  email: string;
  password: string;
}

function App() {
  const [page, setPage] = useState<"home" | "auth" | "dashboard">("home");
  const [isLogin, setIsLogin] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const [form, setForm] = useState<User>({
    name: "",
    email: "",
    password: "",
  });

  // =========================
  // STORAGE FUNCTIONS
  // =========================
  const getUsers = (): User[] => {
    return JSON.parse(localStorage.getItem("users") || "[]");
  };

  const saveUsers = (users: User[]) => {
    localStorage.setItem("users", JSON.stringify(users));
  };

  // =========================
  // HANDLE INPUT
  // =========================
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm({ name: "", email: "", password: "" });
  };

  // =========================
  // AUTH LOGIC
  // =========================
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.email || !form.password || (!isLogin && !form.name)) {
      alert("Please fill all fields");
      return;
    }

    const users = getUsers();

    if (isLogin) {
      const user = users.find(
        (u) => u.email === form.email && u.password === form.password
      );

      if (user) {
        setCurrentUser(user);
        localStorage.setItem("currentUser", JSON.stringify(user));
        setPage("dashboard");
        resetForm();
      } else {
        alert("Invalid email or password");
      }
    } else {
      const exists = users.some((u) => u.email === form.email);
      if (exists) {
        alert("User already exists!");
        return;
      }

      saveUsers([...users, form]);
      alert("Registered successfully!");
      setIsLogin(true);
      resetForm();
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
    setPage("home");
  };

  // =========================
  // AUTO LOGIN
  // =========================
  useEffect(() => {
    const saved = localStorage.getItem("currentUser");
    if (saved) {
      setCurrentUser(JSON.parse(saved));
      setPage("dashboard");
    }
  }, []);

  // =========================
  // UI PAGES
  // =========================

  // 🏠 HOME
  if (page === "home") {
    return (
      <div className="auth-container">
        <div className="gradient-bg"></div>

        <div className="home-content fade-in">
          <h1>Welcome 🚀</h1>
          <p>Your modern login system with dashboard</p>

          <button className="auth-btn" onClick={() => setPage("auth")}>
            Get Started
          </button>
        </div>
      </div>
    );
  }

  // 📊 DASHBOARD
  if (page === "dashboard" && currentUser) {
    return (
      <div className="auth-container">
        <div className="gradient-bg"></div>

        <div className="auth-card slide-up">
          <h2>Dashboard 🎉</h2>
          <p>
            Welcome, <strong>{currentUser.name}</strong>
          </p>
          <p>{currentUser.email}</p>

          <button className="auth-btn" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    );
  }

  // 🔐 AUTH PAGE
  return (
    <div className="auth-container">
      <div className="gradient-bg"></div>

      <form className="auth-card animated" onSubmit={handleSubmit}>
        <h2>{isLogin ? "Login" : "Register"}</h2>

        {!isLogin && (
          <input
            className="auth-input"
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
          />
        )}

        <input
          className="auth-input"
          name="email"
          type="email"
          value={form.email}
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="auth-input"
          name="password"
          type="password"
          value={form.password}
          placeholder="Password"
          onChange={handleChange}
        />

        <button className="auth-btn" type="submit">
          {isLogin ? "Login" : "Register"}
        </button>

        <p className="auth-switch">
          {isLogin ? "No account?" : "Already registered?"}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              resetForm();
            }}
          >
            {isLogin ? " Register" : " Login"}
          </span>
        </p>

        {/* BACK BUTTON */}
        <p className="auth-switch">
          <span onClick={() => setPage("home")}>⬅ Back to Home</span>
        </p>
      </form>
    </div>
  );
}

export default App;