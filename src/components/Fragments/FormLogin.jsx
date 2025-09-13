import { useEffect, useRef, useState } from "react";
import Button from "../Elements/Button/Button";
import InputForm from "../Elements/Input/Index";
import { LogIn } from "lucide-react";
import { authLogin } from "../../services/auth.services";

const FormLogin = () => {
  const [Loginfailed, setLoginFailed] = useState("");
  const handlelogin = (e) => {
    e.preventDefault();
    const data = {
      username: e.target.username.value,
      password: e.target.password.value,
    };
    authLogin(data, (status, res) => {
      if (status) {
        localStorage.setItem("token", res);
        window.location.href = "/products";
      } else {
        setLoginFailed(res.response.data);
      }
    });
  };

  // fokus langsung ke placeholder
  const usernameRef = useRef(null);
  useEffect(() => {
    if (usernameRef.current) {
      usernameRef.current.focus();
    }
  }, []);

  return (
    <form onSubmit={handlelogin}>
      <InputForm label="username" type="text" placeholder="Wahyu Ganteng" name="username" ref={usernameRef} />
      <InputForm label="Password" type="password" placeholder="********" name="password" />
      <Button classname="bg-blue-500 w-full" type="submit">
        <LogIn className="flex w-full" />
      </Button>
      {Loginfailed && <p className="text-red-600 text-sm text-center">{Loginfailed}</p>}
    </form>
  );
};

export default FormLogin;
