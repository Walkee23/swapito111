import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import ListingCard from "../components/ListingCard";
import { listings, categories } from "../data/listings";
import "./Home.css";

const categoryFilters = [{ id: "all", label: "All listings" }, ...categories];

const marketplaceStats = [
  { label: "Trusted sellers", value: "2.4K+" },
  { label: "Active swaps", value: "8,900" },
  { label: "Cities covered", value: "60+" },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Swapito • Discover amazing products";
    window.scrollTo(0, 0);
  }, []);

  const filteredListings = useMemo(() => {
    return listings
      .filter((item) => {
        const matchesCategory =
          selectedCategory === "all" || item.category === selectedCategory;
        const term = search.trim().toLowerCase();
        const matchesSearch =
          term.length === 0 ||
          item.title.toLowerCase().includes(term) ||
          (item.location || "").toLowerCase().includes(term);
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price-asc") return a.price - b.price;
        if (sortBy === "price-desc") return b.price - a.price;
        return b.stats?.views - a.stats?.views;
      });
  }, [selectedCategory, search, sortBy]);

  return (
    <main className="home-page">
      <section className="hero-block">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Swap smarter</p>
            <h1>Discover amazing products from trusted sellers</h1>
            <p className="muted">
              List your unused items, see verified offers, and negotiate swaps
              without leaving your dashboard.
            </p>
            <div className="hero-actions">
              <button
                className="btn primary"
                type="button"
                onClick={() => navigate("/create")}
              >
                Create listing
              </button>
              <button
                className="btn ghost"
                type="button"
                onClick={() => {
                  setSelectedCategory("vehicles");
                  document
                    .getElementById("categories")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Browse categories
              </button>
            </div>

            <div className="hero-stats">
              {marketplaceStats.map((stat) => (
                <div key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-card">
            <div className="hero-card-photo">
              <span>Swapito</span>
            </div>
            <div className="hero-card-body">
              <p>Featured swap</p>
              <h3>iPhone 15 Pro • Cebu</h3>
              <p className="muted">
                Verified seller, open to gadget trades with cash top-up.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="container category-panel">
        <header className="panel-header">
          <h2>Categories</h2>
          <p className="muted">Tap a category to filter listings.</p>
        </header>
        <div className="category-grid">
          {categoryFilters.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className={`category-chip ${
                selectedCategory === cat.id ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container listings-section">
        <div className="listings-toolbar">
          <input
            className="search-input"
            placeholder="Search for products, cities, or sellers"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <div className="toolbar-controls">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              {categoryFilters.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="recent">Trending first</option>
              <option value="price-asc">Lowest price</option>
              <option value="price-desc">Highest price</option>
            </select>
          </div>
        </div>

        {filteredListings.length === 0 ? (
          <div className="empty-state card">
            <h3>No results yet</h3>
            <p className="muted">
              Try another keyword or switch categories to see more matches.
            </p>
          </div>
        ) : (
          <div className="grid cards">
            {filteredListings.map((item) => (
              <ListingCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
