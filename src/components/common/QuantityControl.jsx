function QuantityControl({
  quantity,
  onChange,
  min = 1,
  max = Number.POSITIVE_INFINITY,
  canIncrement = true,
  label,
  className = "",
}) {
  return (
    <div className={`quantity-control ${className}`.trim()} role="group" aria-label={label ? `Quantity for ${label}` : "Select quantity"}>
      <button
        type="button"
        aria-label={label ? `Decrease ${label} quantity` : "Decrease quantity"}
        disabled={quantity <= min}
        onClick={() => onChange(Math.max(min, quantity - 1))}
      >
        −
      </button>
      <output aria-live="polite">{quantity}</output>
      <button
        type="button"
        aria-label={label ? `Increase ${label} quantity` : "Increase quantity"}
        disabled={!canIncrement || quantity >= max}
        onClick={() => onChange(Math.min(max, quantity + 1))}
      >
        +
      </button>
    </div>
  );
}

export default QuantityControl;
