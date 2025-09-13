import { useRouteError } from "react-router-dom";

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="flex justify-center min-h-screen items-center flex-col">
      <h1 className="text-3xl font-bold text-red-800">Oops!</h1>
      <p>404 !! Halaman tidak tersedia </p>
      <p>{error.message}</p>
    </div>
  );
};

export default ErrorPage;
