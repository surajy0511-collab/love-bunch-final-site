import { useState } from "react";

const CHRISTMAS_PRODUCTS = [
  {
    id: "christmas-diy-cookie-kit",
    name: "DIY Cookie Decorating Kit",
    sizeLabel: "Decorating kit",
  },
  {
    id: "christmas-plum-cake",
    name: "Plum Cake (Alcoholic)",
    sizeLabel: "500 g / 1 kg",
    variants: [
      { id: "christmas-plum-cake-500g", label: "500 g" },
      { id: "christmas-plum-cake-1kg", label: "1 kg" },
    ],
  },
  {
    id: "christmas-baath-cake",
    name: "Ba’ath Cake",
    sizeLabel: "500 g / 1 kg",
    variants: [
      { id: "christmas-baath-cake-500g", label: "500 g" },
      { id: "christmas-baath-cake-1kg", label: "1 kg" },
    ],
  },
  {
    id: "christmas-postcard-mini-cookies",
    name: "Post Card Mini Cookies",
    sizeLabel: "Mini cookies",
    variantLabel: "Chocolate",
    variants: [
      { id: "christmas-postcard-mini-dark", label: "Dark chocolate" },
      { id: "christmas-postcard-mini-white", label: "White chocolate" },
    ],
  },
  {
    id: "christmas-assorted-cookie-tin",
    name: "Assorted Butter Cookie Tin (Christmas)",
    sizeLabel: "Festive assortment",
    imageZoom: "1",
  },
];

export default function ChristmasProducts({ filter, onAddToCart, productDetails }) {
  const [selectedVariants, setSelectedVariants] = useState(() =>
    Object.fromEntries(
      CHRISTMAS_PRODUCTS.filter((product) => product.variants).map((product) => [
        product.id,
        product.variants[0].id,
      ]),
    ),
  );
  const isHidden = filter !== "All Batches" && filter !== "The Limited Batch";

  return CHRISTMAS_PRODUCTS.map((product) => {
    const selectedProductId =
      selectedVariants[product.id] ?? product.variants?.[0].id ?? product.id;
    const selectedProduct = productDetails[selectedProductId];

    return (
      <div key={product.id} style={isHidden ? { display: "none" } : undefined}>
        <article
          data-testid={`product-card-${product.id}`}
          data-category="The Limited Batch"
          className="product-card"
        >
          <div className="card-topline">
            <span>Christmas Drop</span>
            <span>{product.sizeLabel}</span>
          </div>
          <div className="product-image">
            <img
              src={selectedProduct.image}
              alt={product.name}
              loading="lazy"
              style={product.imageZoom ? { "--img-zoom": product.imageZoom } : undefined}
            />
          </div>
          <div className="product-info">
            <div>
              <p className="product-note">Christmas Specials</p>
              <h3 data-testid={`product-name-${product.id}`}>{product.name}</h3>
              {product.variants && (
                <label className="product-variant-picker">
                  <span>{product.variantLabel ?? "Size"}</span>
                  <select
                    aria-label={`${product.variantLabel ?? "Size"} for ${product.name}`}
                    data-testid={`size-${product.id}`}
                    value={selectedProductId}
                    onChange={(event) =>
                      setSelectedVariants((current) => ({
                        ...current,
                        [product.id]: event.target.value,
                      }))
                    }
                  >
                    {product.variants.map((variant) => (
                      <option key={variant.id} value={variant.id}>
                        {variant.label} — ₹
                        {productDetails[variant.id].price.toLocaleString("en-IN")}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            <div className="product-buy">
              <strong data-testid={`product-price-${product.id}`}>
                ₹{selectedProduct.price.toLocaleString("en-IN")}
              </strong>
              <button
                className="add-button"
                data-testid={`add-to-cart-${product.id}`}
                aria-label={`Add ${selectedProduct.name} to cart`}
                onClick={() => onAddToCart(selectedProductId)}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14" />
                  <path d="M12 5v14" />
                </svg>
              </button>
            </div>
          </div>
        </article>
      </div>
    );
  });
}
