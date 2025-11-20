import React, { useState } from "react";
import "./Checkout.css";
import { useNavigate, useParams } from "react-router-dom";
import { getListing } from "../data/listings";

/** ===== Inline SVG logos (never 404) ===== */
function PaymentLogo({ brand }) {
  switch (brand) {
    case "visa":
      return (
        <svg viewBox="0 0 64 40" aria-label="Visa" role="img">
          <rect width="64" height="40" rx="6" fill="#1a1f71" />
          <path
            d="M15 27l3-14h4l-3 14h-4zm10.8 0l-2.6-14h3.9l1.1 8.7 4.6-8.7h4.1L31 27h-5.2zm18.5-10.7c-1-.8-2.7-1.7-5-1.7-3.5 0-6 1.8-6 4.4 0 1.9 1.8 3 3.1 3.6 1.4.6 1.9 1 1.9 1.5 0 .8-1.1 1.1-2.1 1.1-1.4 0-2.2-.2-3.3-.7l-.5-.2-.5 2.9c.9.4 2.5.7 4.1.7 3.8 0 6.3-1.8 6.3-4.5 0-1.5-1-2.6-3.3-3.6-1.4-.7-2.2-1.1-2.2-1.7 0-.6.7-1 2-1 1.1 0 2.2.3 2.9.6l.4.2.6-2.8z"
            fill="#fff"
          />
        </svg>
      );
    case "mastercard":
      return (
        <svg viewBox="0 0 64 40" aria-label="Mastercard" role="img">
          <rect width="64" height="40" rx="6" fill="#fff" />
          <circle cx="28" cy="20" r="10" fill="#EA001B" />
          <circle cx="36" cy="20" r="10" fill="#FF5F00" />
        </svg>
      );
    case "amex":
      return (
        <svg viewBox="0 0 64 40" aria-label="American Express" role="img">
          <rect width="64" height="40" rx="6" fill="#2E77BC" />
          <rect x="8" y="12" width="48" height="16" rx="3" fill="#fff" />
          <text
            x="32"
            y="24"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, Segoe UI, Roboto, Arial"
            fontWeight="800"
            fontSize="11"
            fill="#2E77BC"
          >
            AMEX
          </text>
        </svg>
      );
    case "gcash":
      return (
        <svg viewBox="0 0 64 40" aria-label="GCash" role="img">
          <rect width="64" height="40" rx="6" fill="#0F6BD6" />
          <circle cx="22" cy="20" r="9" fill="#fff" opacity=".15" />
          <circle cx="22" cy="20" r="6" fill="#fff" />
          <circle cx="22" cy="20" r="3.4" fill="#0F6BD6" />
          <path
            d="M36 14c3 0 6 1.4 8 3.8M36 20c2 0 4 .8 6 2.4M36 26c1.2 0 2.4.4 3.6 1.2"
            fill="none"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return null;
  }
}

export default function Checkout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const listing = getListing(id);

  // Payment + form state
  const [paymentMethod, setPaymentMethod] = useState("visa");
  const [nameOnCard, setNameOnCard] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");

  // Save card + voucher
  const [saveCard, setSaveCard] = useState(false);
  const [voucher, setVoucher] = useState("");
  const [voucherMsg, setVoucherMsg] = useState("");
  const [voucherApplied, setVoucherApplied] = useState(false);

  if (!listing) return <div className="checkout-container"><div className="checkout-content"><p>Listing not found.</p></div></div>;

  const paymentOptions = [
    { id: "visa", label: "VISA" },
    { id: "mastercard", label: "Mastercard" },
    { id: "amex", label: "Amex" },
    { id: "gcash", label: "GCash" },
  ];

  function handlePayment() {
    // Demo submit
    alert(
      `Submitting payment\n- Method: ${paymentMethod}\n- Save card: ${saveCard ? "Yes" : "No"}\n- Voucher applied: ${voucherApplied ? voucher : "None"}`
    );
    // navigate("/success");
  }

  function applyVoucher() {
    if (!voucher.trim()) {
      setVoucherMsg("Please enter a code.");
      setVoucherApplied(false);
      return;
    }
    if (voucher.trim().toUpperCase() === "SWAPITO10") {
      setVoucherMsg("Voucher applied: 10% off (demo).");
      setVoucherApplied(true);
    } else {
      setVoucherMsg("Sorry, that code isn't valid.");
      setVoucherApplied(false);
    }
  }

  return (
    <div className="checkout-container">
      <div className="checkout-content">
        <h2>Confirm your Swapito payment</h2>

        {/* Payment Method */}
        <section>
          <h3>Payment method</h3>
          <div className="payment-options" role="radiogroup" aria-label="Payment method">
            {paymentOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={paymentMethod === opt.id}
                aria-label={opt.label}
                className={`payment-btn ${paymentMethod === opt.id ? "selected" : ""}`}
                data-label={opt.label}
                onClick={() => setPaymentMethod(opt.id)}
              >
                <PaymentLogo brand={opt.id} />
              </button>
            ))}
          </div>
        </section>

        {/* Card Details */}
        <section>
          <h3>Card details</h3>
          <input
            placeholder="Name on card"
            value={nameOnCard}
            onChange={(e) => setNameOnCard(e.target.value)}
          />
          <input
            placeholder="Card number"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            inputMode="numeric"
          />
          <div className="checkout-row">
            <input
              placeholder="MM/YY"
              value={expiry}
              onChange={(e) => setExpiry(e.target.value)}
              inputMode="numeric"
            />
            <input
              placeholder="CVC"
              value={cvc}
              onChange={(e) => setCvc(e.target.value)}
              inputMode="numeric"
            />
          </div>

          {/* Save card */}
          <label className="save-card">
            <input
              type="checkbox"
              checked={saveCard}
              onChange={(e) => setSaveCard(e.target.checked)}
            />
            <span>Save my card for future transactions</span>
          </label>
        </section>

        {/* Voucher */}
        <section className="voucher-section">
          <h3>Do you have a voucher?</h3>
          <div className="voucher-row">
            <input
              className="voucher-input"
              placeholder="Enter voucher code"
              value={voucher}
              onChange={(e) => setVoucher(e.target.value)}
            />
            <button type="button" className="apply-btn" onClick={applyVoucher}>
              Apply
            </button>
          </div>
          {voucherMsg && (
            <div
              className={`voucher-msg ${voucherApplied ? "success" : "error"}`}
              role="status"
              aria-live="polite"
            >
              {voucherMsg}
            </div>
          )}
        </section>

        {/* Actions (styled like Reserve) */}
        <div className="checkout-actions">
          <button className="btn-primary" onClick={handlePayment}>
            Confirm Payment
          </button>
          <button className="btn-ghost" onClick={() => navigate(-1)}>
            Cancel / Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
