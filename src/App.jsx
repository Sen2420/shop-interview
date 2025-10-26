import React from "react";
import ProductList from "./components/ProductList";

function App() {
  return (
    <div className="bg-gray-200 min-h-screen">
     
      <header className="bg-gray-500 text-white py-6 shadow-md text-center">
        <h1 className="text-3xl font-bold">Store Directory</h1>
        <p className="text-sm mt-1">Books, Stationery, Toys & More</p>
      </header>

     
      <main className="p-6">
        <ProductList />
      </main>

     
    </div>
  );
}

export default App;
