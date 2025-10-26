import React, { useState } from "react";
import CardDetails from "./CardDetails";

const Card = ({ customer }) => {


  const { shop, logo, contact, product } = customer;
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="bg-white shadow-md rounded-xl p-4 max-w-sm mx-auto mb-6">
  
      <img
        src={logo || "https://via.placeholder.com/100"}
        alt={shop}
        className="w-24 h-24 object-contain mb-4 mx-auto"
      />

   
      <h1 className="text-xl font-bold text-gray-800 text-center">{shop}</h1>
      <p className="text-gray-500 text-center mb-4">{contact}</p>

   
      <div className="text-center">
        <button
          onClick={() => setShowDetails(!showDetails)}
          className="px-4 py-2 bg-blue-400 hover:bg-blue-700 text-white rounded-lg font-semibold transition-all duration-200"
        >
          {showDetails ? "Hide Details" : "Show Details"}
        </button>
      </div>

    
      {showDetails && (
        <div className="mt-4">
          <CardDetails product={product} />
        </div>
      )}
    </div>
  );
};

export default Card;
