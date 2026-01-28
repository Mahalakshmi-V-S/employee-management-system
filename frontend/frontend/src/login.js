import { useState } from "react";
import axios from "axios";
import "./App.css";

function Login({ setUser, setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const validate = () => {
    const newErrors = {};

    if (!email) newErrors.email = "Email required";
    if (!password) newErrors.password = "Password required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const login = () => {
    if (!validate()) return;

    axios
      .post("http://localhost:5000/login", { email, password })
      .then(res => {
        setUser(res.data);
      })
      .catch(() => {
        setErrors({ password: "Invalid email or password" });
      });
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>User Login</h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className={errors.email ? "input error" : "input"}
        />
        {errors.email && (
          <p className="error-text">{errors.email}</p>
        )}

         {/* PASSWORD WITH ICON */}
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
            } eye-icon`}
            onClick={() => setShowPassword(!showPassword)}
          ></i>
        </div>

        {errors.password && (
          <p className="error-text">{errors.password}</p>
        )}

        {errors.general && (
          <p className="error-text">{errors.general}</p>
        )}


        <button onClick={login}>Login</button>

        <p
          style={{
            cursor: "pointer",
            marginTop: "12px",
            color: "#0aa37f",
            textAlign: "center"
          }}
          onClick={() => setPage("signup")}
        >
          New user? Sign up
        </p>
      </div>
    </div>
  );
}

export default Login;
