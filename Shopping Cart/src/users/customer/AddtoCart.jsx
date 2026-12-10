import { useState } from "react";
import { useCartStore } from "../../store/CartStore";

import NavbarForPages from "../../components/NavbarForPages";
import api from "../../api/Usersdata";

const AddtoCart = () => {
  const cart = useCartStore((s) => s.cart);
  const setQuantity = useCartStore((s) => s.setQuantity);
  const removeFromCart = useCartStore((s) => s.removeFromCart);

  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const getTotal = (pdt) => Number(pdt.price) * pdt.quantity;
  const grandTotal = cart.reduce((sum, pdt) => sum + getTotal(pdt), 0);

  const handlePay = async () => {
    if (paying) return;
    setPaying(true);
    setError("");

    try {
      // Send only id + quantity. The server looks up the real price.
      const items = cart.map((pdt) => ({
        id: pdt.id,
        quantity: pdt.quantity,
      }));

      const response = await api.post("/payment", { items });

      // Redirect to Stripe Checkout
      window.location.href = response.data.url;
    } catch (err) {
      console.error("Payment error:", err.response?.data || err.message);
      setError(err.response?.data?.message || "Something went wrong. Please try again.");
      setPaying(false);
    }
    // No setPaying(false) on success: the page is navigating away.
  };

  return (
    <div className="mx-auto my-8 max-w-5xl px-4 font-sans text-gray-800">
      <NavbarForPages />

      <h2 className="mb-6 text-2xl font-bold text-gray-900">Shopping Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">Your cart is empty.</p>
      ) : (
        <>
          <div className="w-full overflow-x-auto rounded-lg border border-gray-200 shadow-md">
            <table className="w-full border-collapse bg-white text-left text-sm">
              <thead className="border-b-2 border-gray-200 bg-gray-50">
                <tr>
                  {["Name", "Unit Price", "Quantity", "Total Price"].map((h) => (
                    <th key={h} className="px-6 py-4 font-semibold uppercase text-gray-600">
                      {h}
                    </th>
                  ))}
                  <th className="px-6 py-4 text-center font-semibold uppercase text-gray-600">
                    Remove
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {cart.map((pdt) => (
                  <tr key={pdt.id}>
                    <td className="px-6 py-3">{pdt.name}</td>
                    <td className="px-6 py-3">${Number(pdt.price).toFixed(2)}</td>

                    <td className="px-6 py-3">
                      <button
                        onClick={() => setQuantity(pdt.id, pdt.quantity - 1)}
                        disabled={pdt.quantity <= 1}
                        className="border px-3 disabled:opacity-40"
                      >
                        -
                      </button>
                      <span className="px-3">{pdt.quantity}</span>
                      <button
                        onClick={() => setQuantity(pdt.id, pdt.quantity + 1)}
                        disabled={pdt.quantity >= pdt.stock}
                        className="border px-3 disabled:opacity-40"
                      >
                        +
                      </button>
                    </td>

                    <td className="px-6 py-3 font-semibold">
                      ${getTotal(pdt).toFixed(2)}
                    </td>

                    <td className="px-6 py-3 text-center">
                      <button
                        onClick={() => removeFromCart(pdt.id)}
                        className="rounded border px-3 py-1 text-red-600 hover:bg-red-50"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

          <div className="mt-6 flex items-center justify-between">
            <h3 className="text-lg font-bold">Total Price: ${grandTotal.toFixed(2)}</h3>
            <button
              onClick={handlePay}
              disabled={paying}
              className="rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {paying ? "Redirecting..." : "Pay"}
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AddtoCart;