import { useEffect, useState } from "react";
import api from "../lib/api";

export default function Edit({ selectedId, selectedProduct, setSelectedId, setSelectedProduct }) {

    const [product, setProduct] = useState({
        name: "",
        description: "",
        price: "",
        quantity: ""
    });

    // Load the selected product into the form
    useEffect(() => {

        if (selectedProduct) {
            setProduct(selectedProduct);
        } else {
            setProduct({
                name: "",
                description: "",
                price: "",
                quantity: ""
            });
        }

    }, [selectedProduct]);

    // Handle Input Change
    function handleChange(e) {

        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });

    }

    // Update Product
    function updateProduct() {

        api.put(`/products/${selectedId}`, product)
            .then((response) => {

                console.log(response.data.message);
                setSelectedId(null);
                setSelectedProduct(null);

            })
            .catch((error) => {
                console.log(error);
            });

    }

    function insertProduct(){
        api.post("/products",product)
        .then((response)=>{
            console.log(response.data.message);
        })
        .catch((error)=>{
            console.log(error)
        });
    }

    return (
        <>
            <div className="container p-5 mt-5 bg-white rounded-xl shadow-xl transition">

                <div className="text-xl font-bold">
                    Edit/Insert Product
                </div>

                <div className="grid grid-cols-12 gap-3 mt-4">

                    {/* Name */}
                    <div className="col-span-6">
                        <input
                            type="text"
                            name="name"
                            value={product.name}
                            onChange={handleChange}
                            placeholder="Product Name"
                            className="border border-gray-300 rounded-lg p-2 w-full"
                        />
                    </div>

                    {/* Description */}
                    <div className="col-span-6">
                        <input
                            type="text"
                            name="description"
                            value={product.description}
                            onChange={handleChange}
                            placeholder="Description"
                            className="border border-gray-300 rounded-lg p-2 w-full"
                        />
                    </div>

                    {/* Price */}
                    <div className="col-span-6">
                        <input
                            type="number"
                            name="price"
                            value={product.price}
                            onChange={handleChange}
                            placeholder="Price"
                            className="border border-gray-300 rounded-lg p-2 w-full"
                        />
                    </div>

                    {/* Quantity */}
                    <div className="col-span-6">
                        <input
                            type="number"
                            name="quantity"
                            value={product.quantity}
                            onChange={handleChange}
                            placeholder="Quantity"
                            className="border border-gray-300 rounded-lg p-2 w-full"
                        />
                    </div>

                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-5">

                    <button
                        onClick={updateProduct}
                        className="bg-violet-500 hover:bg-violet-700 shadow-xl text-white px-4 py-2 rounded-xl transition"
                    >
                        Update
                    </button>
                    <button onClick={insertProduct}  className="bg-green-500 hover:bg-blue-400 shadow-xl text-white px-4 py-2 rounded-xl transition">
                        insert
                    </button>

                    <button
                        onClick={() => {
                            setSelectedId(null);
                            setSelectedProduct(null);
                        }}
                        className="bg-gray-500 hover:bg-red-700 shadow-xl text-white px-4 py-2 rounded-xl transition"
                    >
                        Cancel
                    </button>

                </div>

            </div>
        </>
    );
}