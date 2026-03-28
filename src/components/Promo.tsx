import bottleImg from "../assets/Olive Oil.png";
import arr from "../assets/arrow.png";
import "./Promo.css";

function Promo() {
  return (
    <div className="promo-card">
      <div className="tags">
        <span className="tag active">Design Shift</span>
        <span className="tag">Clear out noise</span>
        <span className="tag">Lol</span>
      </div>

      <img className="bottle" src={bottleImg} alt="oil" />

      <div className="content">
        <h2>
          Extra <span className="accent">Virgin</span>
          <br />
          <span className="green">Olive</span> Oil
        </h2>

        <div className="line"></div>

        <p>
          Extra Virgin Olive Oil Planeta Val di Mazara is a versatile and
          high-quality product that can enhance the flavor of many dishes. It is
          a premium product with a rich and complex flavor profile that will be
          a great addition to a variety of dishes.
        </p>
      </div>

      <button className="arrow">
        <img src={arr} />
      </button>
    </div>
  );
}

export default Promo;
