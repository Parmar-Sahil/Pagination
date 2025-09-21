import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios';
import AllCards from './components/AllCards';
import Pagination from './components/Pagination';

function App() {
  const [coinsData, setCoinsData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [postsPerPage] = useState(8);

  const fetchData = async () => {
    const response = await axios.get(
      "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=100&page=1&sparkline=false"
    );
    setCoinsData(response.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const lastPostIdx = currentPage * postsPerPage;
  const firstPostIdx = lastPostIdx - postsPerPage;
  const currentPosts = coinsData.slice(firstPostIdx, lastPostIdx);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        🚀 Crypto Dashboard
      </h1>

      <AllCards coinsData={currentPosts} />

      <div className="mt-8 flex justify-center">
        <Pagination
          totalPosts={coinsData.length}
          postsPerPage={postsPerPage}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
        />
      </div>
    </div>
  );
}

export default App;
