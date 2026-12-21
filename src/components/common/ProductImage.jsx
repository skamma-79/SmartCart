import { useState } from "react";

function ProductImage({ src, alt = "", className = "", loading, fetchPriority, width = 640, height = 640 }) {
  const [imageState, setImageState] = useState({ src: null, status: "loading" });
  const status = imageState.src === src ? imageState.status : "loading";

  if (!src || status === "error") {
    return (
      <span
        className={`${className} image-fallback`.trim()}
        role="img"
        aria-label={alt ? `Image unavailable for ${alt}` : "Product image unavailable"}
      >
        Image unavailable
      </span>
    );
  }

  return (
    <img
      className={`${className}${status === "loading" ? " is-loading" : ""}`.trim()}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      aria-busy={status === "loading"}
      onLoad={() => setImageState({ src, status: "loaded" })}
      onError={() => setImageState({ src, status: "error" })}
    />
  );
}

export default ProductImage;
