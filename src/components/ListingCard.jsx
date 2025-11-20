import React, { useMemo } from "react";
import { Link } from "react-router-dom";
import "./ListingCard.css";
import { categories, fallbackImage } from "../data/listings";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

const categoryMap = categories.reduce(
  (acc, cat) => ({ ...acc, [cat.id]: cat.label }),
  {}
);

export default function ListingCard({ item }) {
  const imgSrc = useMemo(() => {
    if (!item) return fallbackImage;
    if (item.image) return item.image;
    if (Array.isArray(item.images) && item.images.length > 0) return item.images[0];
    if (item.img) return item.img;
    if (item.photo) return item.photo;
    return fallbackImage;
  }, [item]);

  const title = item?.title ?? "Untitled listing";
  const condition = item?.condition ?? "Condition not set";
  const location = item?.location ?? "Metro Manila";
  const price = item?.price ?? 0;
  const status = item?.status ?? "Available";
  const watchers = item?.stats?.watchers ?? 0;
  const categoryLabel = categoryMap[item?.category] ?? "Marketplace";

  return (
    <Link to={`/listing/${item?.id ?? ""}`} className="listing-card">
      <div className="card-media">
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          onError={(e) => {
            if (e.currentTarget.src !== fallbackImage) {
              e.currentTarget.src = fallbackImage;
            }
          }}
        />
        <span className="card-status">{status}</span>
      </div>

      <div className="card-body">
        <div className="card-eyebrow">{categoryLabel}</div>
        <h3 className="card-title">{title}</h3>
        <p className="card-meta">
          {condition} • {location}
        </p>
        <div className="card-footer">
          <span className="card-price">{peso.format(price)}</span>
          <span className="card-watchers">{watchers} watchers</span>
        </div>
      </div>
    </Link>
  );
}
