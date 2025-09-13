import { useContext, useEffect, useState } from "react";
import { useLogin } from "../../Hooks/useLogin";
import Button from "../Elements/Button/Button";
import { useSelector } from "react-redux";
import { DarkMode } from "../../context/DarkMode";

// logout
const handleLogout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

const Navbar = () => {
  const username = useLogin();
  const { isDarkMode, setIsDarkMode } = useContext(DarkMode);
  const [totalCart, setTotalCart] = useState(0);
  const cart = useSelector((state) => state.cart.data);

  //   menghitung jumlah yang ada di cart
  useEffect(() => {
    const sum = cart.reduce((acc, item) => {
      return acc + item.qty;
    }, 0);
    setTotalCart(sum);
  }, [cart]);

  return (
    <div className="flex justify-end h-20 bg-orange-600 text-white items-center px-10">
      {username}
      <Button classname="ml-5 bg-black" onClick={handleLogout}>
        Logout
      </Button>
      <div className="flex items-center rounded-4xl bg-gray-800 p-2 ml-5 mr-5">{totalCart}</div>
      <Button className="px-10 mx-10 rounded-2xl" onClick={() => setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? "☀️" : "🌙"}
      </Button>
    </div>
  );
};

export default Navbar;
