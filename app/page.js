"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import "../styles/plp.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [showFilter, setShowFilter] = useState(true);

  const [showSort, setShowSort] = useState(false);
  const [selectedSort, setSelectedSort] = useState("RECOMMENDED");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  return (
    <>
      <Header />
      <div className="breadcrumb">
  <span className="home">HOME</span>
  <span className="divider">|</span>
  <span className="shop">SHOP</span>
</div>

      {/* TITLE */}
      <section className="title">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Lorem ipsum dolor sit amet consectetur.</p>
      </section>
      <div className="topbar">

        <div className="left-top">
          <span>3425 ITEMS</span>

          <span
            className="hide"
            onClick={() => setShowFilter(!showFilter)}
          >
             {showFilter ? "< HIDE FILTER" : "SHOW FILTER >"}
          </span>
        </div>
        <div className="sort-container">
          <span onClick={() => setShowSort(!showSort)}>
            {selectedSort} ▼
          </span>

          {showSort && (
            <div className="dropdown">
              {[
                "RECOMMENDED",
                "NEWEST FIRST",
                "POPULAR",
                "PRICE : HIGH TO LOW",
                "PRICE : LOW TO HIGH"
              ].map((option) => (
                <p
                  key={option}
                  onClick={() => {
                    setSelectedSort(option);
                    setShowSort(false);
                  }}
                  className={selectedSort === option ? "active" : ""}
                >
                  {selectedSort === option ? "✔ " : ""}
                  {option}
                </p>
              ))}
            </div>
          )}
        </div>

      </div>
      <div className="container">
        <div className={`sidebar-wrapper ${showFilter ? "" : "hide-sidebar"}`}>
          <Sidebar />
        </div>
        <section className={`products ${showFilter ? "" : "full"}`}>
         {products.map((item, index) => (
  <ProductCard
    key={item.id}
    item={item}
    outOfStock={index === 1} 
    index={index}   
  />
))}
        </section>

      </div>

      <Footer />
    </>
  );
}