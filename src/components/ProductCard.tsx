import balance from "../assets/balance.png";
import like from "../assets/like.png";
import cart from "../assets/cart.png";
import comments from "../assets/comments.png";
import "./ProductCard.css";

type Product = {
  title: string;
  price: number;
  image: string;
  country: string;
  countryIcon: string;
  available: boolean;
  code: string;
  id: string;
};

function ProductCard({
  title,
  price,
  image,
  country,
  countryIcon,
  available,
  code,
  id,
}: Product) {
  return (
    <div className="product-card">
      <div className="top">
        <h3>{title}</h3>
        <button className="cart">
          <img src={cart} />
        </button>
      </div>

      <div className="rating">
        <span style={{ color: "#f5cb23" }}>★★★★</span>
        <span style={{ color: "#bababa" }}>★</span>
        <span className="comment">
          <img src={comments} />
          <span className="num">97</span>
        </span>
      </div>

      <div className="country">
        <img src={countryIcon} alt="" />
        <span>{country}</span>
      </div>

      <div className="price">{price} UAH</div>
      <div className="available">
        {available ? "It is available" : "Out of stock"}
      </div>

      <div className="code">code: {code}</div>

      <div className="image">
        <div className="id">id: {id}</div>
        <div className="side-buttons">
          <button>
            <img src={balance} />
          </button>
          <button>
            <img src={like} />
          </button>
        </div>
        <img src={image} alt="" />
      </div>
    </div>
  );
}

export default ProductCard;
