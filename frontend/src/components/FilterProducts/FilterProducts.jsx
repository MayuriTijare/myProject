import "./FilterProducts.css";
const FilterProducts = ({ setFilter }) => {
  return (
    <div className="filter-box">
      <h3>Filter</h3>

      <label>
        <input type="radio" name="price" onChange={() => setFilter("low")} />
        Below ₹1000
      </label>

      <br />

      <label>
        <input type="radio" name="price" onChange={() => setFilter("high")} />
        Above ₹1000
      </label>
    </div>
  );
};

export default FilterProducts;
