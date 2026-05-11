import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) navigate("/dashboard");
  }, []);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password)
      return setError("All fields required");

    if (!validateEmail(form.email))
      return setError("Invalid email format");

    try {
      setLoading(true);

      const hashedPassword = btoa(form.password);

      const res = await axios.get(
        `http://localhost:3000/users?email=${form.email}&password=${hashedPassword}`
      );

      if (res.data.length === 0)
        return setError("Invalid email or password");

      localStorage.setItem("user", JSON.stringify(res.data[0]));

      alert("Login Successful");
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />

        <button disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        Don't have account? <Link to="/">Register</Link>
      </p>
    </div>
  );
};

const container = {
  textAlign: "center",
  marginTop: "50px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
  alignItems: "center",
};

export default Login;