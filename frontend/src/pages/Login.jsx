import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { Link } from "react-router-dom";
import "./Login.css";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();

  const validateForm = () => {
    let validationErrors = {};

    if (!username.trim()) {
      validationErrors.username = "Username is required";
    }

    if (!password.trim()) {
      validationErrors.password = "Password is required";
    } else if (password.length < 6) {
      validationErrors.password = "Password must be minimum 6 characters";
    }

    setErrors(validationErrors);

    return Object.keys(validationErrors).length === 0;
  };

  const handleLogin = () => {
    console.log("Login clicked");

    if (validateForm()) {
      dispatch(
        login({
          username,
          password,
        }),
      );

      setErrors({});

      alert("Login Successful");

      console.log("User Logged In", {
        username,
        password,
      });
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        {errors.username && <p className="error">{errors.username}</p>}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {errors.password && <p className="error">{errors.password}</p>}

        <button onClick={handleLogin}>Login</button>

        <div className="login-options">
          <Link to="/forgot-password">Forgot Password?</Link>

          <Link to="/register">Create new account</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
