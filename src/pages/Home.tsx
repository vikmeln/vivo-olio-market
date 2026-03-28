import Filters from "../components/Filters";
import Promo from "../components/Promo";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import RANEA from "../assets/RANEA.png";
import italy from "../assets/Italy.png";
import world from "../assets/world.png";
import Monini from "../assets/Monini.png";
import DeCecco from "../assets/De Cecco.png";
import arrow from "../assets/arrow.png";
import "./Home.css";

function Home() {
  return (
    <div className="home">
      <div className="filters">
        <Filters />
      </div>

      <div className="main-content">
        <div className="top-bar">
          <div className="sorting">
            <div className="sorting-row">
              <span>sorting:</span>
              <div className="select">
                New <span className="arro">▾</span>
              </div>
            </div>

            <div className="nav-arrows">
              <button>‹</button>
              <button>›</button>
            </div>
          </div>
        </div>

        <div className="promo-grid">
          <Promo />
          <Promo />
        </div>

        <div className="products-grid">
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
        </div>
        <div className="promo-banner">
          <button className="explore">
            Explore Now
            <span className="arr">
              <img src={arrow} />
            </span>
          </button>
          <p className="text">
            The flinderfox breezes through neon twilight with adjustable pancake
            logic
          </p>
        </div>
        <div className="products-grid">
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Extra Virgin Olive Oil Planeta Val di Mazara - 500ml"
            price={699}
            image={RANEA}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Monini Classico Extra Virgin Olive Oil for Salads 1L"
            price={699}
            image={Monini}
            country="All world"
            countryIcon={world}
            available={true}
            code="000086213"
            id="12345689"
          />
          <ProductCard
            title="Borges Classic Olive Oil for frying and stewing"
            price={499}
            image={DeCecco}
            country="Val di Mazara"
            countryIcon={italy}
            available={true}
            code="000086213"
            id="12345689"
          />
        </div>
        <Pagination />
      </div>
    </div>
  );
}

export default Home;
