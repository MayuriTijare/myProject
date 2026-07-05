import { Routes, Route } from "react-router-dom";
import FrontPage from "../pages/FrontPage";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ForgotPassword from "../pages/ForgotPassword";
import Men from "../pages/Men";
import Women from "../pages/Women";
import Jewellery from "../pages/Jewellery";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<FrontPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/men" element={<Men />} />
      <Route path="/women" element={<Women />} />
      <Route path="/jewellery" element={<Jewellery/>}/>
    </Routes>
  );
};

export default AppRoutes;
