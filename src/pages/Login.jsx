import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { loginUser, errorMessage } from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already logged in - go to the employee list
  if (localStorage.getItem("token")) {
    return <Navigate to="/employees" replace />;
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!form.identifier.trim()) newErrors.identifier = "Username or email is required";
    if (!form.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setServerError("");
    setLoading(true);
    try {
      const res = await loginUser({ username: form.identifier, password: form.password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("username", res.data.user.username);
      navigate("/employees");
    } catch (err) {
      if (err.response && err.response.status === 429) {
        setServerError("Too many login attempts, please wait and try again");
      } else {
        setServerError(errorMessage(err, "Login failed"));
      }
    }
    setLoading(false);
  };

  return (
    <div className="row justify-content-center">
      <div className="col-md-5">
        <div className="card">
          <div className="card-body">
            <h3 className="card-title mb-3">Login</h3>
            {serverError && <div className="alert alert-danger">{serverError}</div>}
            <form onSubmit={handleSubmit} noValidate>
              <div className="mb-3">
                <label className="form-label" htmlFor="identifier">
                  Username or Email
                </label>
                <input
                  id="identifier"
                  name="identifier"
                  className={`form-control ${errors.identifier ? "is-invalid" : ""}`}
                  value={form.identifier}
                  onChange={handleChange}
                />
                {errors.identifier && (
                  <div className="invalid-feedback">{errors.identifier}</div>
                )}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="password">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  className={`form-control ${errors.password ? "is-invalid" : ""}`}
                  value={form.password}
                  onChange={handleChange}
                />
                {errors.password && <div className="invalid-feedback">{errors.password}</div>}
              </div>
              <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                {loading ? "Logging in..." : "Login"}
              </button>
            </form>
            <p className="mt-3 mb-0">
              No account yet? <Link to="/signup">Signup</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
