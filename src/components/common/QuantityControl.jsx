function QuantityControl({
  quantity,
  onChange,
  min = 1,
  max = Number.POSITIVE_INFINITY,
  canIncrement = true,
}) {
  return (
    <div className="quantity-control" role="group" aria-label="Select quantity">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= min}
        onClick={() => onChange(Math.max(min, quantity - 1))}
      >
        −
      </button>
      <output aria-live="polite">{quantity}</output>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={!canIncrement || quantity >= max}
        onClick={() => onChange(Math.min(max, quantity + 1))}
      >
        +
      </button>
    </div>
  );
}

export default QuantityControl;
