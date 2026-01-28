import { useState } from "react";
import axios from "axios";
import "./App.css";

function Signup({ setPage }) {
  const [name, setName] = useState("");        // ✅ ADDED
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");        // ✅ empty for "Select Role"
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const signup = () => {
  let newErrors = {};

  if (!name) newErrors.name = "Name required";
  if (!email) newErrors.email = "Email required";
  if (!password) newErrors.password = "Password required";
  if (!role) newErrors.role = "Select role";

  setErrors(newErrors);

  if (Object.keys(newErrors).length > 0) return;

  axios
    .post("http://localhost:5000/signup", { name, email, password, role })
    .then(() => {
      setPage("login");
    })
    .catch(() => {
      setErrors({ email: "Email already exists" });
    });
};

<div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={e => setPassword(e.target.value)}
    className={errors.password ? "input error" : "input"}
  />

  <span
    className="toggle-password"
    onClick={() => setShowPassword(!showPassword)}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
</div>

{errors.password && (
  <p className="error-text">{errors.password}</p>
)}


  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Sign Up</h2>

        {/* ✅ NAME INPUT */}
        <input
  placeholder="Name"
  value={name}
  onChange={e => setName(e.target.value)}
  className={errors.name ? "input error" : "input"}
/>
{errors.name && <p className="error-text">{errors.name}</p>}

<input
  type="email"
  placeholder="Email"
  value={email}
  onChange={e => setEmail(e.target.value)}
  className={errors.email ? "input error" : "input"}
/>
{errors.email && <p className="error-text">{errors.email}</p>}

<div className="password-wrapper">
  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password"
    value={password}
    onChange={e => setPassword(e.target.value)}
    className={errors.password ? "input error" : "input"}
  />

  <i
    className={`fa-solid ${
      showPassword ? "fa-eye-slash" : "fa-eye"
    } eye-icon signup-eye`}
    onClick={() => setShowPassword(!showPassword)}
  ></i>
</div>

{errors.password && (
  <p className="error-text">{errors.password}</p>
)}

       <select
  value={role}
  onChange={e => setRole(e.target.value)}
  className={errors.role ? "input error" : "input"}
>
  <option value="">Select Role</option>
  <option value="admin">Admin</option>
  <option value="employee">Employee</option>
</select>
{errors.role && <p className="error-text">{errors.role}</p>}


        <button onClick={signup}>Create Account</button>

        <p
          style={{
            cursor: "pointer",
            marginTop: "12px",
            color: "#0aa37f",
            textAlign: "center"
          }}
          onClick={() => setPage("login")}
        >
          Already a user? Login
        </p>
      </div>
    </div>
  );
}

export default Signup;
