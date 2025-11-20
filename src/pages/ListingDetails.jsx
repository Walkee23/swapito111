import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { categories, fallbackImage, getListing } from "../data/listings";
import "./ListingDetails.css";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

const categoryMap = categories.reduce(
  (acc, category) => ({ ...acc, [category.id]: category.label }),
  {}
);

export default function ListingDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListing(id);

  useEffect(() => {
    if (listing) {
      document.title = `${listing.title} • Swapito`;
    }
    window.scrollTo(0, 0);
  }, [listing]);

  if (!listing) {
    return (
      <div className="container missing">
        <h2>Listing not found</h2>
        <p className="muted">
          The item you’re looking for was removed or never existed.
        </p>
        <button className="btn primary" type="button" onClick={() => navigate("/")}>
          Back to marketplace
        </button>
      </div>
    );
  }

  const gallery = listing.images?.length ? listing.images : [fallbackImage];

  return (
    <main className="item-page">
      <div className="container detail-shell">
        <button className="back-button" type="button" onClick={() => navigate(-1)}>
          ← Back to listings
        </button>

        <header className="detail-header">
          <div>
            <p className="eyebrow">{categoryMap[listing.category] ?? "Swap listing"}</p>
            <h1>{listing.title}</h1>
            <p className="muted">
              {listing.condition} • {listing.location}
            </p>
          </div>
          <div className="detail-price">
            <strong>{peso.format(listing.price)}</strong>
            <span>{listing.status}</span>
          </div>
        </header>

        <div className="detail-grid">
          <section className="gallery">
            <img
              src={gallery[0] || fallbackImage}
              alt={listing.title}
              className="gallery-main"
              onError={(e) => {
                if (e.currentTarget.src !== fallbackImage) {
                  e.currentTarget.src = fallbackImage;
                }
              }}
            />
            <div className="gallery-thumbs">
              {gallery.slice(1).map((img, index) => (
                <img
                  key={img}
                  src={img}
                  alt={`${listing.title} ${index + 2}`}
                  onError={(e) => {
                    if (e.currentTarget.src !== fallbackImage) {
                      e.currentTarget.src = fallbackImage;
                    }
                  }}
                />
              ))}
            </div>
          </section>

          <aside className="card summary-card">
            <p className="eyebrow">Swap preferences</p>
            <h3>What the seller wants</h3>
            <p>{listing.swapFor || "Open to reasonable offers"}</p>

            <ul className="highlight-list">
              {(listing.highlights || []).map((highlight) => (
                <li key={highlight.label}>
                  <span>{highlight.label}</span>
                  <strong>{highlight.value}</strong>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="btn primary"
              onClick={() => navigate(`/checkout/${listing.id}`)}
            >
              Message seller
            </button>
            <button
              type="button"
              className="btn ghost"
              onClick={() => alert("Saved to your watchlist (demo).")}
            >
              Save listing
            </button>
          </aside>
        </div>

        <section className="card details-card">
          <p className="eyebrow">Item information</p>
          <p>{listing.description}</p>

          <div className="spec-grid">
            {Object.entries(listing.specs || {}).map(([label, value]) => (
              <div key={label} className="spec-block">
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="card seller-card">
          <p className="eyebrow">Seller</p>
          <div className="seller-info">
            <div className="avatar-md">
              {listing.seller?.name?.slice(0, 1) ?? "S"}
            </div>
            <div>
              <strong>{listing.seller?.name}</strong>
              <p className="muted">
                Rating {listing.seller?.rating ?? "–"} •{" "}
                {listing.seller?.response ?? "Response time unknown"}
              </p>
            </div>
            <button
              type="button"
              className="btn ghost"
              onClick={() => navigate("/profile")}
            >
              View profile
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
