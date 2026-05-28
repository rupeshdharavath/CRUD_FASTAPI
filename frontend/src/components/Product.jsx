import { useEffect, useState } from "react";
import api from "../lib/api.js";

export default function Product({ setSelectedId, setSelectedProduct }) {

    const [products, setProducts] = useState([]);

    // Delete Product
    function delete_product(id) {

        api.delete(`/products/${id}`)
            .then((response) => {

                console.log(response.data.message);

                setProducts(
                    products.filter((product) => product.id !== id)
                );

            })
            .catch((error) => {
                console.log(error);
            });

    }

    // Fetch Products
    useEffect(() => {

        api.get("/products")
            .then((response) => {

                setProducts(response.data.data);

            })
            .catch((error) => {
                console.log(error);
            });

    }, []);

    return (
        <>
            <div className="container p-3 mt-4 bg-white rounded-xl shadow-xl">

                <label className="text-2xl font-bold">
                    Product
                </label>

                <div className="container mx-auto p-3 pt-4 mt-4 rounded-xl">

                    {/* Header */}
                    <div className="grid grid-cols-12 gap-2 p-2 font-bold text-xl bg-gray-100 rounded-lg">

                        <div className="col-span-1 ps-3">
                            ID
                        </div>

                        <div className="col-span-2 ps-3">
                            Name
                        </div>

                        <div className="col-span-2 ps-3">
                            Description
                        </div>

                        <div className="col-span-2 ps-3">
                            Price
                        </div>

                        <div className="col-span-2 ps-3">
                            Quantity
                        </div>

                        <div className="col-span-3 ps-3">
                            Actions
                        </div>

                    </div>

                    {/* Product Rows */}
                    {
                        products.map((product) => (

                            <div
                                key={product.id}
                                className="grid grid-cols-12 gap-2 p-2 mt-2 bg-gray-50 rounded-lg hover:scale-101 transition"
                            >

                                <div className="col-span-1 ps-3">
                                    {product.id}
                                </div>

                                <div className="col-span-2 ps-3">
                                    {product.name}
                                </div>

                                <div className="col-span-2 ps-3">
                                    {product.description}
                                </div>

                                <div className="col-span-2 ps-3">
                                    ₹ {product.price}
                                </div>

                                <div className="col-span-2 ps-3">
                                    {product.quantity}
                                </div>

                                <div className="col-span-3 flex gap-2">

                                    {/* Edit Button */}
                                    <button
                                        onClick={() => {
                                            setSelectedId(product.id);
                                            setSelectedProduct(product);
                                        }}
                                        className="px-3 py-1 text-white bg-blue-500 rounded-lg hover:scale-105 shadow-xl transition"
                                    >
                                        Edit
                                    </button>

                                    {/* Delete Button */}
                                    <button
                                        onClick={() => delete_product(product.id)}
                                        className="px-3 py-1 text-white bg-red-500 rounded-lg hover:scale-105 shadow-xl transition"
                                    >
                                        Delete
                                    </button>

                                </div>

                            </div>

                        ))
                    }

                </div>

            </div>
        </>
    );
}