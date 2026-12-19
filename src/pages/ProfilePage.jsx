import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/useAuth";
import AddressFields from "../components/common/AddressFields";
import { emptyAddress } from "../utils/auth";

function validateAddress(addr) {
  const errs = {};
  if (!addr.recipientName.trim()) errs.recipientName = "Enter the recipient's name.";
  if (!/^[0-9+\-\s]{10,15}$/.test(addr.phone.trim())) errs.phone = "Enter a valid phone number (10–15 digits).";
  if (!addr.houseNumber.trim()) errs.houseNumber = "Enter the house or flat number.";
  if (!addr.street.trim()) errs.street = "Enter the street or area.";
  if (!addr.city.trim()) errs.city = "Enter the city.";
  if (!addr.state.trim()) errs.state = "Enter the state.";
  if (!/^[0-9]{6}$/.test(addr.pinCode.trim())) errs.pinCode = "Enter a 6-digit PIN code.";
  return errs;
}

function ProfilePage() {
  const { user, logOut, updateAddress } = useAuth();

  const [address, setAddress] = useState(() => ({
    ...emptyAddress(),
    ...(user?.address ?? {}),
  }));
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState(false);

  if (!user) return <Navigate to="/login" replace />;

  function handleSave(event) {
    event.preventDefault();
    const errs = validateAddress(address);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    updateAddress(address);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  const hasAddress = Boolean(user.address?.city || user.address?.street);
  const displayLocation = hasAddress
    ? `${user.address.city}${user.address.state ? ", " + user.address.state : ""}`
    : "No address saved";

  return (
    <div className="page-container profile-page">
      <div className="profile-header">
        <div className="profile-avatar" aria-hidden="true">
          {user.username.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <h1 className="profile-username">{user.username}</h1>
          <p className="profile-email">{user.email}</p>
          <p className="profile-location-line">
            <span aria-hidden="true">⌖</span> {displayLocation}
          </p>
        </div>
        <button
          className="button button-outline profile-logout"
          type="button"
          onClick={logOut}
        >
          Log out
        </button>
      </div>

      <section className="profile-section">
        <h2 className="profile-section-title">Delivery address</h2>
        <p className="profile-section-desc">
          Saved here, your address is prefilled at checkout. You can still edit it before placing an order.
        </p>
        <form onSubmit={handleSave} noValidate>
          <AddressFields values={address} onChange={setAddress} errors={errors} />
          <div className="profile-form-actions">
            <button className="button button-primary" type="submit">Save address</button>
            {saved && <span className="profile-saved-notice" role="status">Address saved ✓</span>}
          </div>
        </form>
      </section>

      <section className="profile-section">
        <h2 className="profile-section-title">Your storefronts</h2>
        <div className="profile-storefront-links">
          {["food", "quick-commerce", "lifestyle"].map((s) => (
            <Link key={s} className="button button-outline" to={`/${s}`}>
              {s === "food" ? "🍔 Food" : s === "quick-commerce" ? "⚡ Quick Commerce" : "🛍️ Lifestyle"}
            </Link>
          ))}
        </div>
      </section>

      <p className="profile-demo-note">
        <strong>Demo prototype.</strong> User data lives only in your browser&rsquo;s localStorage. No data leaves your device.
      </p>
    </div>
  );
}

export default ProfilePage;
