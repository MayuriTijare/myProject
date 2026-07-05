import { Link } from "react-router-dom"
import './Register.css';

const Register = () => {
  return (
    <div className="register-container">
      <div className="register-box">
        <h3>Create an account</h3>
        <input type="text" placeholder="Enter username"/>
        <input type="email" placeholder="Enter email"/>
        <input type="password" placeholder="Enter password"/>
        <button>Create Account</button>
        <div className="register-options">
          <h3>Already have an account?</h3>
          <span><Link to="/login">Login</Link></span>
        </div>
      </div>
    </div>
  )
}

export default Register
