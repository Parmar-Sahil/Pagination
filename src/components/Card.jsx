import React from "react";

const Card = ({ image, name, symbol, price, marketCap, change }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 flex flex-col items-center text-center transition-transform hover:scale-105 hover:shadow-lg">
      {/* Coin Logo */}
      <img src={image} alt={name} className="w-14 h-14 mb-3" />

      {/* Name + Symbol */}
      <h2 className="text-lg font-bold text-gray-800">{name}</h2>
      <p className="text-sm text-gray-500 mb-2">{symbol.toUpperCase()}</p>

      {/* Price */}
      <p className="text-xl font-semibold text-gray-900">${price.toLocaleString()}</p>

      {/* 24h Change */}
      <p
        className={`mt-1 text-sm font-medium ${
          change >= 0 ? "text-green-600" : "text-red-600"
        }`}
      >
        {change >= 0 ? "▲" : "▼"} {change.toFixed(2)}%
      </p>

      {/* Market Cap */}
      <p className="text-xs text-gray-500 mt-2">
        Mkt Cap: ${marketCap.toLocaleString()}
      </p>
    </div>
  );
};

export default Card;
