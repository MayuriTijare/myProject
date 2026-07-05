import { useEffect, useState } from "react";

import Navbar from "../Navbar/Navbar";
import Offers from "../Offers/Offers";
import ProductCard from "../ProductCard/ProductCard";
import Footer from "../Footer/Footer";
import FilterProducts from "../FilterProducts/FilterProducts";
import SortBy from "../SortBy/SortBy";
import Specifications from "../Specifications/Specifications";

import "./CategoryPLP.css";
import { useDispatch, useSelector } from "react-redux";

import { setProducts, setLoading } from "../../features/products/productSlice";

const CategoryPLP = ({ title, category }) => {
  const [sort, setSort] = useState("");

  const [filter, setFilter] = useState("");

  const dispatch = useDispatch();

  const products = useSelector((state) => state.products.items);

  const loading = useSelector((state) => state.products.loading);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        dispatch(setLoading(true));

        const response = await fetch(
          `https://fakestoreapi.com/products/category/${category}`,
        );

        const data = await response.json();

        dispatch(setProducts(data));
      } catch (error) {
        console.log("API Error:", error);
      } finally {
        dispatch(setLoading(false));
      }
    };

    fetchProducts();
  }, [category, dispatch]);

  // Filter and Sort Logic

  let updatedProducts = [...products];

  // Filter by price

  if (filter === "low") {
    updatedProducts = updatedProducts.filter((product) => product.price < 1000);
  }

  if (filter === "high") {
    updatedProducts = updatedProducts.filter(
      (product) => product.price >= 1000,
    );
  }

  // Sort by price

  if (sort === "price-low") {
    updatedProducts = updatedProducts.sort(
      (a, b) => Number(a.price) - Number(b.price),
    );
  }

  if (sort === "price-high") {
    updatedProducts = updatedProducts.sort(
      (a, b) => Number(b.price) - Number(a.price),
    );
  }

  return (
    <>
      <Navbar />

      <Offers />

      <h1 className="page-title">{title}</h1>

      {loading ? (
        <h2>Loading Products...</h2>
      ) : (
        <div className="plp-container">
          {/* Left Sidebar */}

          <div className="sidebar">
            <FilterProducts setFilter={setFilter} />

            <Specifications />
          </div>

          {/* Products Section */}

          <div className="product-section">
            <SortBy setSort={setSort} />

            <div className="products">
              {updatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default CategoryPLP;
