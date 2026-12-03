const CHRISTMAS_PRODUCTS = [
  {
    id: "christmas-diy-cookie-kit",
    name: "DIY Cookie Decorating Kit",
    price: 150,
    image: "./images/christmas-diy-cookie-kit.jpg",
    size: "Decorating kit",
  },
  {
    id: "christmas-baath-cake",
    name: "Baath Cake (500 g)",
    price: 600,
    image: "./images/christmas-baath-cake.jpg",
    size: "500 g",
  },
  {
    id: "christmas-plum-cake",
    name: "Plum Cake",
    image: "./images/christmas-plum-cake.jpg",
    size: "Enquire for price",
  },
  {
    id: "christmas-postcard-mini-cookies",
    name: "Post Card Mini Cookies",
    price: 100,
    image: "./images/christmas-postcard-mini-cookies.jpg",
    size: "Mini cookies",
  },
];

export default function ChristmasProducts({ filter, onAddToCart }) {
  const isHidden = filter !== "All Batches" && filter !== "The Limited Batch";

  return CHRISTMAS_PRODUCTS.map((product) => (
    <div key={product.id} style={isHidden ? { display: "none" } : undefined}>
      <article
        data-testid={`product-card-${product.id}`}
        data-category="The Limited Batch"
        className="product-card"
      >
        <div className="card-topline">
          <span>Christmas Drop</span>
          <span>{product.size}</span>
        </div>
        <div className="product-image">
          <img src={product.image} alt={product.name} loading="lazy" />
        </div>
        <div className="product-info">
          <div>
            <p className="product-note">Christmas Specials</p>
            <h3 data-testid={`product-name-${product.id}`}>{product.name}</h3>
          </div>
          <div className="product-buy">
            {product.price !== undefined ? (
              <>
                <strong data-testid={`product-price-${product.id}`}>₹{product.price}</strong>
                <button
                  className="add-button"
                  data-testid={`add-to-cart-${product.id}`}
                  aria-label={`Add ${product.name} to cart`}
                  onClick={() => onAddToCart(product.id)}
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
              </>
            ) : (
              <a
                className="product-enquire-button"
                data-testid={`enquire-${product.id}`}
                href={`https://wa.me/919137843418?text=${encodeURIComponent(
                  `Hello Lovebatch! I would like to enquire about the ${product.name} from your Christmas Specials.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Enquire Now
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  ));
}
