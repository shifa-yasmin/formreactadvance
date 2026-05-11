import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const validatePassword = (password) =>
    /^(?=.*[!@#$%^&*]).{8,}$/.test(password);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.password || !form.confirmPassword)
      return setError("All fields are required");

    if (!validateEmail(form.email))
      return setError("Invalid email format");

    if (!validatePassword(form.password))
      return setError(
        "Password must be 8+ characters & include special character"
      );

    if (form.password !== form.confirmPassword)
      return setError("Passwords do not match");

    try {
      setLoading(true);

      const existing = await axios.get(
        `http://localhost:3000/users?email=${form.email}`
      );

      if (existing.data.length > 0)
        return setError("Email already exists");

      const hashedPassword = btoa(form.password);

      await axios.post("http://localhost:3000/users", {
        fullName: form.fullName,
        email: form.email,
        password: hashedPassword,
        createdAt: new Date(),
      });

      alert("Registration Successful");
      navigate("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      <h2>Register</h2>

      <form onSubmit={handleSubmit}>
        <input name="fullName" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} />
        <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} />

        <button disabled={loading}>
          {loading ? "Registering..." : "Register"}
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <p>
        Already have account? <Link to="/login">Login</Link>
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

export default Register;