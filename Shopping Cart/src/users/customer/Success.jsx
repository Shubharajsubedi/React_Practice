import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../store/CartStore";

const Success = () => {
  const clearCart = useCartStore((s) => s.clearCart);

  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div className="mx-auto my-16 max-w-md text-center">
      <h2 className="mb-2 text-2xl font-bold text-green-700">Payment successful</h2>
      <p className="mb-6 text-gray-600">Thank you for your order.</p>
      <Link to="/" className="rounded bg-green-600 px-6 py-2 font-semibold text-white">
        Continue shopping
      </Link>
    </div>
  );
};

export default Success;
