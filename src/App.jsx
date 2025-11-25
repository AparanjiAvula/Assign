import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import productsData from "./data/products.json";

export default function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const itemsPerPage = 4;

  useEffect(() => {
    setProducts(productsData);
  }, []);

  const addProduct = (newProduct) => {
    setProducts((prev) => [...prev, { ...newProduct, id: prev.length + 1 }]);
  };

  // FILTER + SEARCH
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // PAGINATION DATA
  const start = (page - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  // Reset page on search change
  useEffect(() => {
    setPage(1);
  }, [search]);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Header />

      <SearchBar search={search} setSearch={setSearch} />

      <ProductForm addProduct={addProduct} />

      <ProductList products={paginated} />

      {/* Pagination */}
      <div className="flex flex-wrap justify-center items-center gap-3 mt-6">

        {/* Prev */}
        <button
          onClick={prevPage}
          disabled={page === 1}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Prev
        </button>

        {/* Page Numbers */}
        <div className="flex gap-2">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <button
              key={num}
              onClick={() => setPage(num)}
              className={`px-3 py-1 rounded ${
                page === num
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 hover:bg-gray-300"
              }`}
            >
              {num}
            </button>
          ))}
        </div>

        {/* Next */}
        <button
          onClick={nextPage}
          disabled={page === totalPages}
          className="px-4 py-2 bg-gray-300 rounded disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
