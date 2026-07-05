import "./ForgotPassword.css";

const ForgotPassword = () => {
  return (
    <div className="forgot-pwd-container">
      <div className="forgot-pwd-box">
        <h3>Reset Password</h3>
        <input type="text" placeholder="Enter Username"/>
        <input type="password" placeholder="Enter new password"/>
        <input type="password" placeholder="Confirm new password"/>
        <button>Reset Password</button>
      </div>
    </div>
  )
}

export default ForgotPassword
