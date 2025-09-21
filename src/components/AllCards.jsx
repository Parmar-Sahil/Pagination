import React from "react";
import Card from "./Card";

const AllCards = ({ coinsData }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {coinsData.map((coin) => (
        <Card
          key={coin.id}
          image={coin.image}
          name={coin.name}
          symbol={coin.symbol}
          price={coin.current_price}
          change={coin.price_change_percentage_24h}
          marketCap={coin.market_cap}
        />
      ))}
    </div>
  );
};

export default AllCards;
