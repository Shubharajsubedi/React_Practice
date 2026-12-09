import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCartStore } from "../../store/CartStore";
import usePayStore from "../../store/PayStore";

const AddtoCart = () => {
  const { cart, removeFromCart } = useCartStore();
  const { viewSales } = usePayStore();
  const navigate = useNavigate();

  // { [productId]: quantity }
  const [count, setCount] = useState({});

  const getQuantity = (id) => count[id] || 1;

  const Increament = (pdt) => {
    setCount((prev) => {
      const qnty = prev[pdt.id] || 1;
      if (qnty >= pdt.stock) return prev; // can't exceed stock
      return { ...prev, [pdt.id]: qnty + 1 };
    });
  };

  const Decreament = (id) => {
    setCount((prev) => {
      const qnty = prev[id] || 1;
      if (qnty <= 1) return prev;
      return { ...prev, [id]: qnty - 1 };
    });
  };

  const getTotal = (pdt) => Number(pdt.price) * getQuantity(pdt.id);

  const grandtotal = cart.reduce((sum, pdt) => sum + getTotal(pdt), 0);

  const handleRemove = (id) => {
    removeFromCart(id);
    // Drop the leftover quantity for the removed item
    setCount((prev) => {
      const { [id]: _removed, ...rest } = prev;
      return rest;
    });
  };

  const handlePay = () => {
    if (cart.length === 0) return;

    const purchasedItems = cart.map((pdt) => {
      const quantity = getQuantity(pdt.id);

      return {
        ...pdt,
        // keep the old field names so PayStore / purchased page still work
        productname: pdt.name,
        productprice: Number(pdt.price),
        quantity,
        totalprice: Number(pdt.price) * quantity,
      };
    });

    viewSales(purchasedItems);
    navigate("/purchased");
  };

  return (
    <div className="mx-auto my-8 max-w-5xl px-4 font-sans text-gray-800">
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
                    <th
                      key={h}
                      className="px-6 py-4 font-semibold uppercase text-gray-600"
                    >
                      {h}
                    </th>
                  ))}
                  <th className="px-6 py-4 text-center font-semibold uppercase text-gray-600">
                    Remove
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {cart.map((pdt) => {
                  const quantity = getQuantity(pdt.id);

                  return (
                    <tr key={pdt.id}>
                      <td className="px-6 py-3">{pdt.name}</td>
                      <td className="px-6 py-3">Rs. {pdt.price}</td>

                      <td className="px-6 py-3">
                        <button
                          onClick={() => Decreament(pdt.id)}
                          className="border px-3"
                        >
                          -
                        </button>
                        <span className="px-3">{quantity}</span>
                        <button
                          onClick={() => Increament(pdt)}
                          disabled={quantity >= pdt.stock}
                          className="border px-3 disabled:opacity-40"
                        >
                          +
                        </button>
                      </td>

                      <td className="px-6 py-3 font-semibold">
                        Rs. {getTotal(pdt)}
                      </td>

                      <td className="px-6 py-3 text-center">
                        <button
                          onClick={() => handleRemove(pdt.id)}
                          className="rounded border px-3 py-1 text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <h3 className="text-lg font-bold">Total Price: Rs. {grandtotal}</h3>
            <button
              onClick={handlePay}
              className="rounded bg-green-600 px-6 py-2 font-semibold text-white hover:bg-green-700"
            >
              Pay
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default AddtoCart;