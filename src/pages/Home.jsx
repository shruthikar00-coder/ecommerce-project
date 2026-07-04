import React, { useState } from "react";
import Container from "@mui/material/Container";
import FilterBar from "../components/FilterBar";
import ProductList from "../components/ProductList";
function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  return (
    <Container maxWidth={false} disableGutters sx={{ mt: 3, px: 2 }}>
      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />
      <ProductList search={search} category={category} />
    </Container>
  );
}

export default Home;