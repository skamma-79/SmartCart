import { useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import storefronts from "../../data/storefronts";

function SearchBar({ service }) {
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(urlQuery);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const navigate = useNavigate();
  const store = storefronts[service];
  const suggestions = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return [];

    return store.products
      .filter((product) =>
        [product.name, product.brandOrVendor].some((value) =>
          value.toLocaleLowerCase().includes(term),
        ),
      )
      .slice(0, 5);
  }, [query, store.products]);

  function submitSearch(searchTerm) {
    const trimmedQuery = searchTerm.trim();
    setSuggestionsOpen(false);
    navigate(`/${service}/search${trimmedQuery ? `?q=${encodeURIComponent(trimmedQuery)}` : ""}`);
  }

  function handleSubmit(event) {
    event.preventDefault();
    submitSearch(query);
  }

  return (
    <div className="search-wrap">
      <form className="search-bar" role="search" onSubmit={handleSubmit}>
        <span className="search-icon" aria-hidden="true">⌕</span>
        <input
          aria-label={`Search ${store?.name ?? "SmartCart"}`}
          aria-autocomplete="list"
          aria-expanded={suggestionsOpen && suggestions.length > 0}
          aria-controls="search-suggestions"
          autoComplete="off"
          placeholder={
            service === "food"
              ? "Search restaurants, dishes..."
              : service === "lifestyle"
                ? "Search fashion, beauty, electronics..."
                : "Search everyday essentials..."
          }
          value={query}
          onFocus={() => setSuggestionsOpen(true)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setSuggestionsOpen(false);
          }}
          onChange={(event) => {
            setQuery(event.target.value);
            setSuggestionsOpen(true);
          }}
        />
        <button type="submit" aria-label="Search">→</button>
      </form>
      {suggestionsOpen && suggestions.length > 0 && (
        <ul className="search-suggestions" id="search-suggestions" role="listbox" aria-label="Search suggestions">
          {suggestions.map((product) => (
            <li key={product.id}>
              <button
                type="button"
                role="option"
                aria-selected="false"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  setQuery(product.name);
                  submitSearch(product.name);
                }}
              >
                <span>{product.name}</span>
                <small>{product.brandOrVendor}</small>
              </button>
            </li>
          ))}
          <li className="suggestion-all">
            <button type="button" onMouseDown={(event) => event.preventDefault()} onClick={() => submitSearch(query)}>
              Search all {store.name} products for “{query.trim()}”
            </button>
          </li>
        </ul>
      )}
    </div>
  );
}

export default SearchBar;