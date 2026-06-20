import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Form({ setUser }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: "user" // default role
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Fill all fields");
      return;
    }

    setUser(form);
    localStorage.setItem("user", JSON.stringify(form));

    navigate("/");
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
  <h2>Login</h2>

  <input
    name="name"
    placeholder="Name"
    value={form.name}
    onChange={handleChange}
  />

  <input
    name="email"
    placeholder="Email" 
    value={form.email}
    onChange={handleChange}
  />

  <select name="role" value={form.role} onChange={handleChange}>
    <option value="user">User</option>
    <option value="admin">Admin</option>
  </select>

  <button type="submit">Login</button>
</form>
  );
}

export default Form;