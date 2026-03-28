import filter from "../assets/filter.png";
import "./Filters.css";

function Filters() {
  return (
    <div className="filters">
      <div className="filters-header">
        <h3>Filters</h3>
        <span className="icon">
          <img src={filter} />
        </span>
      </div>

      <div className="filter-block">
        <p className="title">Price category</p>
        <input type="range" min="0" max="990" />
        <div className="range-values">
          <span>0 $</span>
          <span>990 $</span>
        </div>
      </div>

      <FilterSection
        title="Oil Type"
        items={[
          "Extra Virgin",
          "Virgin",
          "Organic",
          "Cold-Pressed",
          "Flavored",
        ]}
      />

      <FilterSection
        title="Olive Variety"
        items={["Arbequina", "Koroneiki", "Picual", "Blend"]}
      />

      <FilterSection
        title="Brand"
        items={[
          "All brands",
          "Aceites Unicos",
          "Almazaras de la Subbética",
          "Chateau Margüi (Skywalker)",
          "Ciccolella",
          "Cuadrat Valley",
          "Cufrol",
          "Franci",
          "Frantoi Cutrera",
          "Galantino",
          "Kavalaria",
        ]}
      />

      <FilterSection
        title="Region"
        items={[
          "Ukraine",
          "Italy",
          "Greece",
          "Spain",
          "Turkey",
          "Portugal",
          "Tunisia",
          "Croatia",
          "Cyprus",
        ]}
      />

      <FilterSection
        title="Raw Material"
        items={[
          "Olive",
          "Sunflower Seeds",
          "Avocado",
          "Coconut",
          "Grapeseed",
          "Sesame Seeds",
          "Pumpkin Seeds",
          "Flaxseed",
          "Peanuts",
          "Walnuts",
          "Blends",
        ]}
      />

      <FilterSection title="Acidity Level" items={["Slider (0.1% – 0.8%)"]} />

      <FilterSection
        title="Best For"
        items={["Salads", "Frying", "Sauces", "Premium Tasting"]}
      />

      <FilterSection
        title="Packaging"
        items={["Glass", "Tin", "Sauce Bottle", "PET", "Gift Box"]}
      />

      <FilterSection
        title="Volume"
        items={["250 ml", "500 ml", "750 ml", "1 L"]}
      />

      <FilterSection
        title="Intensity"
        items={["Mild", "Robust", "Peppery", "Nutty"]}
      />

      <FilterSection
        title="Diet & Certifications"
        items={[
          "Organic",
          "Vegan",
          "Kosher",
          "Halal",
          "Gluten-Free",
          "Non-GMO",
        ]}
      />

      <FilterSection
        title="Availability"
        items={["In stock", "Out of stock"]}
      />
    </div>
  );
}

export default Filters;

function FilterSection({ title, items }: any) {
  return (
    <div className="filter-block">
      <p className="title">{title}</p>

      {items.map((item: string) => (
        <label key={item} className="checkbox">
          <span>{item}</span>
          <input type="checkbox" />
        </label>
      ))}

      <span className="save">SAVE ALL</span>
    </div>
  );
}
