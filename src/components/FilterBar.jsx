import React from "react";
function FilterBar({ search, setSearch, category, setCategory }) {
  return (
    <div style={{ margin: "3px" }}>
      <input placeholder="Search products..."value={search} onChange={(e) => setSearch(e.target.value)}/>
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>All</option>
        <option>Electronics</option>
        <option>Footwear</option>
      </select>
    </div>
  );
}
export default FilterBar;