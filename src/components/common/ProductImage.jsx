import { useState } from "react";

function ProductImage({ src, alt = "", className = "", loading }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
    return (
      <span
        className={`${className} image-fallback`.trim()}
        role={alt ? "img" : undefined}
        aria-label={alt ? `Photo unavailable: ${alt}` : undefined}
        aria-hidden={!alt}
      >
        Photo unavailable
      </span>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailedSrc(src)}
    />
  );
}

export default ProductImage;
