import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";

const TableCart = (props) => {
  const { products } = props;
  const cart = useSelector((state) => state.cart.data);
  const [TotalPrice, setTotalPrice] = useState(0);

  // menampilkan isi cart
  useEffect(() => {
    if (products.length > 0 && cart.length > 0) {
      const sum = cart.reduce((acc, item) => {
        const product = products.find((product) => product.id === item.id);
        return acc + product.price * item.qty;
      }, 0);
      setTotalPrice(sum);
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, products]);

  // menjumlahkan barang di keranjang
  const TotalPriceRef = useRef(null);
  useEffect(() => {
    if (cart.length > 0) {
      TotalPriceRef.current.style.display = "table-row";
    } else {
      TotalPriceRef.current.style.display = "none";
    }
  });

  return (
    <table className="text-left text-sm table-auto border-separate border-spacing-x-7">
      <thead>
        <tr>
          <th>Product</th>
          <th>Price</th>
          <th>Quantity</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {products.length > 0 &&
          cart.map((item) => {
            const product = products.find((product) => product.id === item.id);
            if (!product) return null;
            return (
              <tr key={item.id}>
                <td>{product.title.substring(0, 10)}</td>
                <td>Rp {product.price.toLocaleString("id-ID", { styles: "currency", currency: "IDR" })}</td>
                <td>{item.qty}</td>
                <td>Rp {(item.qty * product.price).toLocaleString("id-ID", { styles: "currency", currency: "IDR" })}</td>
              </tr>
            );
          })}
        <tr ref={TotalPriceRef}>
          <td colSpan={3}>
            <b>Total Price</b>
          </td>
          <td>
            <b>Rp {TotalPrice.toLocaleString("id-ID", { styles: "currency", currency: "IDR" })}</b>
          </td>
        </tr>
      </tbody>
    </table>
  );
};

export default TableCart;
