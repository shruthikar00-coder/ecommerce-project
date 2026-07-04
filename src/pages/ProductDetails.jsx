import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { Container, Typography, Button, Box } from "@mui/material";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";
function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const product = products.find((p) => p.id === Number(id));
  if (!product) return <h2>Product not found</h2>;
  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ textAlign: "center" }}>
        <img src={product.image} style={{ width: "100%", maxWidth: "300px" }} />
        <Typography variant="h4">{product.name}</Typography>
        <Typography variant="h6">₹{product.price}</Typography>
        <Typography>{product.category}</Typography>
        <Button variant="contained" sx={{ mt: 2 }}onClick={() => addToCart(product)} >Add to Cart </Button>
      </Box>
    </Container>
  );
}
export default ProductDetails;