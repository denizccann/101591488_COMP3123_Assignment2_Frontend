import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { signupUser, errorMessage } from "../services/api";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  if (localStorage.getItem("token")) {
    return <Navigate to="/employees" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (form.username.trim().length < 3)
      newErrors.username = "Username must be at least 3 characters";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (form.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setServerError("");
    setLoading(true);
    try {
      await signupUser(form);
      navigate("/login");
    } catch (err) {
      setServerError(errorMessage(err, "Signup failed"));
    }
    setLoading(false);
  };

  const field = (label, name, type = "text") => (
    <div className="mb-3">
      <label className="form-label" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className={`form-control ${errors[name] ? "is-invalid" : ""}`}
        value={form[name]}
        onChange={handleChange}
      />
      {errors[name] && <div className="invalid-feedback">{errors[name]}</div>}
    </div>
  );

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title mb-3">Signup</h3>
            {serverError && <div className="alert alert-danger">{serverError}</div>}
            <form onSubmit={handleSubmit} noValidate>
              {field("Username", "username")}
              {field("Email", "email", "email")}
              {field("Password", "password", "password")}
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Signing up..." : "Signup"}
              </button>
            </form>
            <p className="mt-3 mb-0">
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
