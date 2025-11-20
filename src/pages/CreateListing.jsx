import React, { useMemo, useState } from "react";
import "./CreateListing.css";
import { categories } from "../data/listings";

const peso = new Intl.NumberFormat("en-PH", {
  style: "currency",
  currency: "PHP",
  maximumFractionDigits: 0,
});

const CATEGORY_OPTIONS = categories;

const DEFAULT_FORM = {
  title: "",
  category: CATEGORY_OPTIONS[0]?.id ?? "vehicles",
  condition: "Brand new",
  price: "",
  location: "",
  swapFor: "",
  description: "",
};

const DEFAULT_MEDIA = ["", "", ""];

export default function CreateListing() {
  const [form, setForm] = useState(DEFAULT_FORM);
  const [media, setMedia] = useState(DEFAULT_MEDIA);
  const [saving, setSaving] = useState(false);

  const previewImage = useMemo(() => {
    return media.find((url) => Boolean(url.trim()));
  }, [media]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleMediaChange = (index, value) => {
    setMedia((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      alert(
        `Draft saved for ${form.title || "Untitled listing"} in ${
          form.location || "your location"
        }. Hook this up to your API when ready.`
      );
      setSaving(false);
    }, 800);
  };

  return (
    <main className="create-listing-page">
      <div className="container create-listing-shell">
        <div className="create-header">
          <div>
            <p className="eyebrow">Create Listing</p>
            <h1>Share what you want to swap or sell</h1>
            <p className="muted">
              Fill in the details below. You can always update the price or
              photos later from your dashboard.
            </p>
          </div>
        </div>

        <div className="create-grid">
          <section className="card form-card">
            <form onSubmit={handleSubmit} className="listing-form">
              <label className="form-group">
                <span className="label">Title</span>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  placeholder="Ex. 2019 Toyota Vios XE"
                  required
                />
              </label>

              <div className="form-row">
                <label className="form-group">
                  <span className="label">Category</span>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                  >
                    {CATEGORY_OPTIONS.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="form-group">
                  <span className="label">Condition</span>
                  <select
                    name="condition"
                    value={form.condition}
                    onChange={handleChange}
                  >
                    <option value="Brand new">Brand new</option>
                    <option value="Like new">Like new</option>
                    <option value="Used • Excellent">Used • Excellent</option>
                    <option value="Used • Good">Used • Good</option>
                    <option value="Needs love">Needs love</option>
                  </select>
                </label>
              </div>

              <div className="form-row">
                <label className="form-group">
                  <span className="label">Price (PHP)</span>
                  <input
                    name="price"
                    type="number"
                    min="0"
                    step="100"
                    value={form.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    required
                  />
                </label>

                <label className="form-group">
                  <span className="label">City / Location</span>
                  <input
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Ex. Quezon City"
                  />
                </label>
              </div>

              <label className="form-group">
                <span className="label">Preferred swap</span>
                <input
                  name="swapFor"
                  value={form.swapFor}
                  onChange={handleChange}
                  placeholder="Tell interested buyers what trades you prefer"
                />
              </label>

              <label className="form-group">
                <span className="label">Description</span>
                <textarea
                  name="description"
                  rows={4}
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Highlight key upgrades, inclusions, and reasons for selling."
                />
              </label>

              <div className="media-grid">
                {media.map((value, index) => (
                  <label key={index} className="form-group">
                    <span className="label">Photo {index + 1} URL</span>
                    <input
                      value={value}
                      onChange={(e) =>
                        handleMediaChange(index, e.target.value)
                      }
                      placeholder="https://"
                    />
                  </label>
                ))}
              </div>

              <button type="submit" className="btn primary" disabled={saving}>
                {saving ? "Saving draft..." : "Save listing draft"}
              </button>
            </form>
          </section>

          <aside className="card preview-card">
            <p className="eyebrow">Your listing preview</p>
            <div className="preview-photo">
              {previewImage ? (
                <img src={previewImage} alt="Listing preview" />
              ) : (
                <div className="preview-placeholder">Add photos</div>
              )}
            </div>

            <div className="preview-body">
              <p className="muted">
                {CATEGORY_OPTIONS.find((c) => c.id === form.category)?.label ??
                  "Swapito listing"}
              </p>
              <h3>{form.title || "Untitled listing"}</h3>
              <p>{form.location || "Your location"}</p>
              <strong className="preview-price">
                {form.price ? peso.format(Number(form.price)) : "₱0"}
              </strong>
              {form.swapFor && (
                <p className="muted small">
                  Looking to swap for: {form.swapFor}
                </p>
              )}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
