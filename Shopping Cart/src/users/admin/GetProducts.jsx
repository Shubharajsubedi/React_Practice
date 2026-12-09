import { useEffect, useState } from "react";
import api from "../../api/Usersdata";
import { useCartStore } from "../../store/CartStore";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const GetProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { cart, addToCart } = useCartStore();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/upload/getproducts");
        setProducts(response.data.products);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p className="p-6">Loading products...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  return (
    <div className="mx-auto mt-8 grid max-w-5xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => {
        const inCart = cart.some((p) => p.id === product.id);
        const outOfStock = product.stock <= 0;

        return (
          <div key={product.id} className="rounded-xl bg-white p-4 shadow">
            <img
              src={`${BASE_URL}${product.product_image}`}
              alt={product.name}
              className="mb-3 h-48 w-full rounded object-cover"
            />

            <h3 className="font-semibold text-gray-800">{product.name}</h3>
            <p className="text-gray-600">Rs. {product.price}</p>
            <p className="mb-3 text-sm text-gray-500">
              {outOfStock ? "Out of stock" : `${product.stock} in stock`}
            </p>

            <button
              onClick={() => addToCart(product)}
              disabled={inCart || outOfStock}
              className="w-full rounded bg-purple-600 p-2 text-white hover:bg-purple-700 disabled:opacity-50"
            >
              {inCart ? "In cart" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default GetProducts;