import { forwardRef } from "react";

const Input = forwardRef(({ type, placeholder, name, icons }, ref) => {
  <label htmlFor="">{icons && <span>{icons}</span>}</label>;
  return <input type={type} icons={icons} className="text-sm border rounded w-full py-2 px-3 text-slate-600 placeholder: opacity-50" placeholder={placeholder} name={name} id={name} ref={ref} />;
});

export default Input;
