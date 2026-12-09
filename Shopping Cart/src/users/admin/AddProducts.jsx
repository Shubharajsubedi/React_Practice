
import { useState } from "react";
import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
import api from "../../api/Usersdata";
import GetProducts from "./GetProducts";

const CreateProduct = () => {
    // const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    // Submit product to backend
    const onSubmit = async (data) => {
        try {
            setLoading(true);
            setError("");

            // Create FormData because we are uploading an image
            const formData = new FormData();

            formData.append("name", data.name);
            formData.append("price", data.price);
            formData.append("stock", data.stock);
            formData.append("productImage", data.productImage[0]);

            // Send product to Express backend
            const response = await api.post(
                "/upload/addproducts",
                formData
            );

            alert(response.data.message);

            reset();

            // Navigate to products page
            // navigate("/upload/getproducts");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to upload product."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-lg rounded-xl bg-white p-8 shadow">

                <h1 className="mb-6 text-2xl font-bold text-gray-800">
                    Create Product
                </h1>

                {error && (
                    <p className="mb-4 rounded bg-red-100 p-3 text-red-600">
                        {error}
                    </p>
                )}

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-5"
                >

                    {/* Product name */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Product Name
                        </label>

                        <input
                            type="text"
                            placeholder="Enter product name"
                            className="w-full rounded border p-3"
                            {...register("name", {
                                required: "Product name is required"
                            })}
                        />

                        {errors.name && (
                            <p className="text-sm text-red-500">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* Product price */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Product Price
                        </label>

                        <input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter price"
                            className="w-full rounded border p-3"
                            {...register("price", {
                                required: "Price is required",
                                min: {
                                    value: 0,
                                    message: "Price cannot be negative"
                                },
                                validate: value =>
                                    Number.isInteger(Number(value)) ||
                                    "Price must be a whole number"
                            })}
                        />

                        {errors.price && (
                            <p className="text-sm text-red-500">
                                {errors.price.message}
                            </p>
                        )}
                    </div>

                    {/* Product stock */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Product Stock
                        </label>

                        <input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter stock"
                            className="w-full rounded border p-3"
                            {...register("stock", {
                                required: "Stock is required",
                                min: {
                                    value: 0,
                                    message: "Stock cannot be negative"
                                },
                                validate: value =>
                                    Number.isInteger(Number(value)) ||
                                    "Stock must be a whole number"
                            })}
                        />

                        {errors.stock && (
                            <p className="text-sm text-red-500">
                                {errors.stock.message}
                            </p>
                        )}
                    </div>

                    {/* Product image */}
                    <div>
                        <label className="mb-2 block font-medium">
                            Product Image
                        </label>

                        <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            className="w-full rounded border p-3"
                            {...register("productImage", {
                                required: "Product image is required",
                                validate: {
                                    fileType: files =>
                                        ["image/jpeg", "image/png", "image/webp"].includes(files?.[0]?.type) ||
                                        "Only JPG, PNG and WEBP are allowed",

                                    fileSize: files =>
                                        files?.[0]?.size <= 5 * 1024 * 1024 ||
                                        "Image must be smaller than 5MB"
                                }
                            })}
                        />

                        {errors.productImage && (
                            <p className="text-sm text-red-500">
                                {errors.productImage.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded bg-purple-600 p-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-50"
                    >
                        {loading ? "Uploading..." : "Create Product"}
                    </button>

                </form>
            </div>

            <GetProducts/>
        </div>
    );
};

export default CreateProduct;
