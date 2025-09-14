import { Link } from "react-router-dom";
import FormLogin from "../Fragments/FormLogin";
import { DarkMode } from "../../context/DarkMode";
import { useContext } from "react";
import Button from "../Elements/Button/Button";

const AuthLayouts = (props) => {
  const { title, children, type } = props;
  const { isDarkMode, setIsDarkMode } = useContext(DarkMode);
  return (
    <div className={`flex justify-center min-h-screen items-center ${isDarkMode && "bg-slate-800 text-white"}`}>
      <div className="w-full max-w-xs">
        <Button className="absolute px-10 mx-10 rounded-2xl" onClick={() => setIsDarkMode(!isDarkMode)}>
          {isDarkMode ? "☀️" : "🌙"}
        </Button>
        <h1 className="text-blue-600 text-3xl font-bold mb-2">{title}</h1>
        <p className="font-medium text-slate-500 mb-8">welecome, Please enter your details</p>
        {children}
        <p className="text-sm mt-5 text-center">
          {type === "Login" ? "Don't have an account? " : "Already have an account? "}
          <Link to={type === "Login" ? "/register" : "/login"} className="font-bold text-blue-600">
            {type === "Login" ? "Register" : "Login"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthLayouts;
