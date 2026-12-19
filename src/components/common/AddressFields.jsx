/**
 * AddressFields – reusable address form section
 * Used in: SignupPage, ProfilePage, CheckoutPage
 *
 * Props:
 *   values   – address object { recipientName, phone, houseNumber, street, city, state, pinCode }
 *   onChange – (newAddressObject) => void
 *   errors   – { fieldName: errorString }
 *   disabled – boolean (optional, greys out fields)
 */
function AddressFields({ values, onChange, errors = {}, disabled = false }) {
  function handle(event) {
    const { name, value } = event.target;
    onChange({ ...values, [name]: value });
  }

  return (
    <div className="address-fields form-grid">
      <label className="form-wide">
        Recipient name
        <input
          name="recipientName"
          autoComplete="name"
          placeholder="Full name of the recipient"
          maxLength="80"
          value={values.recipientName}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.recipientName)}
          aria-describedby={errors.recipientName ? "addr-err-name" : undefined}
        />
        {errors.recipientName && <span className="field-error" id="addr-err-name" role="alert">{errors.recipientName}</span>}
      </label>
      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="10-digit mobile number"
          maxLength="15"
          value={values.phone}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errors.phone ? "addr-err-phone" : undefined}
        />
        {errors.phone && <span className="field-error" id="addr-err-phone" role="alert">{errors.phone}</span>}
      </label>
      <label>
        House / Flat number
        <input
          name="houseNumber"
          autoComplete="address-line1"
          placeholder="Flat 4B, Block C…"
          maxLength="60"
          value={values.houseNumber}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.houseNumber)}
          aria-describedby={errors.houseNumber ? "addr-err-house" : undefined}
        />
        {errors.houseNumber && <span className="field-error" id="addr-err-house" role="alert">{errors.houseNumber}</span>}
      </label>
      <label className="form-wide">
        Street / Area
        <input
          name="street"
          autoComplete="address-line2"
          placeholder="Street name and neighbourhood"
          maxLength="120"
          value={values.street}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.street)}
          aria-describedby={errors.street ? "addr-err-street" : undefined}
        />
        {errors.street && <span className="field-error" id="addr-err-street" role="alert">{errors.street}</span>}
      </label>
      <label>
        City
        <input
          name="city"
          autoComplete="address-level2"
          placeholder="City"
          maxLength="60"
          value={values.city}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.city)}
          aria-describedby={errors.city ? "addr-err-city" : undefined}
        />
        {errors.city && <span className="field-error" id="addr-err-city" role="alert">{errors.city}</span>}
      </label>
      <label>
        State
        <input
          name="state"
          autoComplete="address-level1"
          placeholder="State"
          maxLength="60"
          value={values.state}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.state)}
          aria-describedby={errors.state ? "addr-err-state" : undefined}
        />
        {errors.state && <span className="field-error" id="addr-err-state" role="alert">{errors.state}</span>}
      </label>
      <label>
        PIN code
        <input
          name="pinCode"
          autoComplete="postal-code"
          inputMode="numeric"
          placeholder="6-digit PIN code"
          maxLength="6"
          value={values.pinCode}
          onChange={handle}
          disabled={disabled}
          aria-invalid={Boolean(errors.pinCode)}
          aria-describedby={errors.pinCode ? "addr-err-pin" : undefined}
        />
        {errors.pinCode && <span className="field-error" id="addr-err-pin" role="alert">{errors.pinCode}</span>}
      </label>
    </div>
  );
}

export default AddressFields;
