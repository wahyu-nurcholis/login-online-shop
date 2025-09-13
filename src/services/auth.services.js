import axios from "axios";
import { jwtDecode } from "jwt-decode";

export const authLogin = (data, callback) => {
  axios
    .post("https://fakestoreapi.com/auth/login", data)
    .then((res) => {
      callback(true, res.data.token);
    })
    .catch((err) => {
      callback(false, err);
    });
};

// mendapatkan username untuk di navbar
export const getUsername = (token) => {
  const decoded = jwtDecode(token);
  return decoded.user;
};
