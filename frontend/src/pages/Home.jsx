import { useState } from "react";

import Edit from "../components/Edit";
import Navbar from "../components/Navbar";
import Product from "../components/Product";
import Quote from "../components/Quote";
import Background from "../Layouts/Backgound";

export default function Home() {

    // Shared State
    const [selectedId, setSelectedId] = useState(null);
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <>
            <Background>

                <Navbar />

                <div className="container mx-auto w-3/4">

                    <div className="grid grid-cols-12 gap-4">

                        {/* Edit Component */}
                        <div className="col-span-8 p-4">

                            <Edit
                                selectedId={selectedId}
                                selectedProduct={selectedProduct}
                                setSelectedId={setSelectedId}
                                setSelectedProduct={setSelectedProduct}
                            />

                        </div>

                        {/* Quote */}
                        <div className="col-span-4 p-4">
                            <Quote />
                        </div>

                    </div>

                    {/* Product Component */}
                    <Product
                        setSelectedId={setSelectedId}
                        setSelectedProduct={setSelectedProduct}
                    />

                </div>

            </Background>
        </>
    )
}