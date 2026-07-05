import "./SortBy.css";

const SortBy = ({ setSort }) => {

  return (

    <div className="sort-box">

      <label>
        Sort By:
      </label>


      <select
        onChange={(e)=>setSort(e.target.value)}
      >

        <option value="">
          Select
        </option>


        <option value="price-low">
          Price Low to High
        </option>


        <option value="price-high">
          Price High to Low
        </option>


      </select>


    </div>

  );

};


export default SortBy;