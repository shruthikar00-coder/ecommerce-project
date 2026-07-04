import React from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { Grid } from "@mui/material";
function ProductList({ search, category }) {
  const filtered = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (category === "All" || p.category === category)
    );
  });

  return (
    <Grid container spacing={2} sx={{ px: 2 }}>
  {filtered.map((product) => (
    <Grid
      key={product.id}
      size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
    >
      <ProductCard product={product} />
    </Grid>
  ))}
</Grid>
  );
}

export default ProductList;