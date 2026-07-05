import { Link } from "react-router-dom";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate= useNavigate();

  return (
    <nav className="navbar">
      <div className="logo">StyleHub</div>

      <div className="menu">
        <Link to="/men">Men</Link>
        <Link to="/women">Women</Link>
        <Link to="/jewellery">Jewellery</Link>
      </div>

      <div className="actions">
        <input type="text" placeholder="Search products" />

        <button onClick={()=>navigate("/login")}>Login</button>

        <span className="cart-img">🛒</span>
      </div>
    </nav>
  );
};

export default Navbar;
