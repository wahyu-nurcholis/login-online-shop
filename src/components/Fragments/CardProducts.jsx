import Button from "../Elements/Button/Button";
import { ShoppingCart } from "lucide-react";
import { Rate } from "antd";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/slices/cartSlice";

const CardProducts = (props) => {
  const { children } = props;
  return <div className="w-full max-w-2xs bg-gray-800 border border-gray-700 rounded-lg shadow mx-3 my-2 flex flex-col justify-between">{children}</div>;
};

const Header = (props) => {
  const { id, image } = props;
  return (
    <Link to={`/product/${id}`}>
      <img src={image} alt="product" className="p-8 rounded-t-lg h-60 w-full object-cover" />
    </Link>
  );
};

const Body = (props) => {
  const { children, name } = props;
  return (
    <div className="px-5 pb-8 h-full">
      <a href="#">
        <h5 className="text-xl font-semibold -tracking-tight text-white">{name.substring(0, 20)} ...</h5>
        <p className="text-sm text-white">{children.substring(0, 100)}</p>
        <div className="mt-3">
          <Rate size="15px" />
        </div>
      </a>
    </div>
  );
};

const Footer = (props) => {
  const { price, id } = props;
  const dispatch = useDispatch();
  return (
    <div className="flex items-center justify-between px-5 pb-5">
      <span className="text-2xl font-bold text-white">Rp {price.toLocaleString("id-ID", { styles: "currency", currency: "IDR" })}</span>
      <Button classname="bg-orange-600 text-sm" onClick={() => dispatch(addToCart({ id, qty: 1 }))}>
        <ShoppingCart size={15} />
      </Button>
    </div>
  );
};

Object.assign(CardProducts, { Header, Body, Footer });

export default CardProducts;
