import React, { useEffect, useState } from "react";
import "./Profile.css";

const PROFILE_KEY = "swapito_profile";
const CARDS_KEY = "swapito_cards";

const DEFAULT_PROFILE = {
  name: "Michael Abad",
  email: "michael@swapito.com",
  phone: "+63 917 555 0101",
  address: "Palm Grove Residences, Cebu City",
  city: "Cebu City",
  country: "Philippines",
};

const DEFAULT_CARDS = [
  { id: 1, brand: "Visa", last4: "4242", exp: "08/30", isDefault: true },
  { id: 2, brand: "Mastercard", last4: "5577", exp: "01/28", isDefault: false },
];

const NOTIFICATIONS = [
  "You have a new message about your iPhone listing.",
  "Kara sent an offer for your Toyota Vios.",
  "Swap protection enabled for your last 3 exchanges.",
  "Weekly digest: 12 new traders followed you.",
];

function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore
  }
}

export default function Profile() {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [form, setForm] = useState(DEFAULT_PROFILE);
  const [cards, setCards] = useState(DEFAULT_CARDS);

  useEffect(() => {
    document.title = "Profile • Swapito";
    window.scrollTo(0, 0);
    const storedProfile = loadFromStorage(PROFILE_KEY, DEFAULT_PROFILE);
    setProfile(storedProfile);
    setForm(storedProfile);
    setCards(loadFromStorage(CARDS_KEY, DEFAULT_CARDS));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfile(form);
    saveToStorage(PROFILE_KEY, form);
    alert("Profile saved. Hook this up to your API once ready.");
  };

  const handleSetDefaultCard = (id) => {
    const updated = cards.map((card) => ({
      ...card,
      isDefault: card.id === id,
    }));
    setCards(updated);
    saveToStorage(CARDS_KEY, updated);
  };

  const handleRemoveCard = (id) => {
    const updated = cards.filter((card) => card.id !== id);
    setCards(updated);
    saveToStorage(CARDS_KEY, updated);
  };

  const handleAddCard = () => {
    const id = Date.now();
    const newCard = {
      id,
      brand: "Visa",
      last4: String(Math.floor(1000 + Math.random() * 9000)),
      exp: "12/30",
      isDefault: cards.length === 0,
    };
    const updated = [...cards, newCard];
    setCards(updated);
    saveToStorage(CARDS_KEY, updated);
  };

  return (
    <main className="profile-screen">
      <div className="container profile-shell">
        <section className="card profile-card">
          <div className="avatar-lg">{profile.name.slice(0, 1)}</div>
          <h1>{profile.name}</h1>
          <p className="muted">{profile.email}</p>
          <div className="profile-info">
            <span>{profile.address}</span>
            <span>{profile.phone}</span>
          </div>

          <div className="profile-stats">
            <div>
              <strong>24</strong>
              <span>Active listings</span>
            </div>
            <div>
              <strong>4.9</strong>
              <span>Seller rating</span>
            </div>
            <div>
              <strong>18</strong>
              <span>Successful swaps</span>
            </div>
          </div>
        </section>

        <section className="card edit-card">
          <p className="eyebrow">Edit profile</p>
          <h2>Personal details</h2>
          <form className="profile-form" onSubmit={handleSubmit}>
            <label>
              <span className="label">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span className="label">Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              <span className="label">Phone</span>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </label>

            <label>
              <span className="label">Address</span>
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </label>

            <div className="form-row">
              <label>
                <span className="label">City</span>
                <input
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />
              </label>

              <label>
                <span className="label">Country</span>
                <input
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                />
              </label>
            </div>

            <button type="submit" className="btn primary">
              Save profile
            </button>
          </form>
        </section>
      </div>

      <div className="container profile-shell secondary">
        <section className="card notifications-card">
          <p className="eyebrow">Notifications</p>
          <h2>What’s new</h2>
          <ul>
            {NOTIFICATIONS.map((note, index) => (
              <li key={note}>
                <span className="badge">{index + 1}</span>
                <p>{note}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card cards-card">
          <p className="eyebrow">Payment methods</p>
          <h2>Manage saved cards</h2>
          {cards.length === 0 ? (
            <p className="muted">Add a card to speed up secure swaps.</p>
          ) : (
            <ul className="saved-cards">
              {cards.map((card) => (
                <li key={card.id}>
                  <div>
                    <strong>
                      {card.brand} •••• {card.last4}
                    </strong>
                    <span className="muted">Exp {card.exp}</span>
                  </div>
                  <div className="card-actions">
                    {!card.isDefault && (
                      <button
                        type="button"
                        className="btn ghost"
                        onClick={() => handleSetDefaultCard(card.id)}
                      >
                        Set default
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn ghost"
                      onClick={() => handleRemoveCard(card.id)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <button type="button" className="btn-outline" onClick={handleAddCard}>
            + Add card (demo)
          </button>
        </section>
      </div>
    </main>
  );
}
