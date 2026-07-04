import React, { useContext } from "react";
import { Container, Typography, Button } from "@mui/material";
import { CartContext } from "../context/CartContext";
function CartPage() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  return (
    <Container sx={{ mt: 3 }}>
      <Typography variant="h4">Cart</Typography>
      {cart.map((item) => (
  <div
    key={item.id}
    style={{ display: "flex", alignItems: "center", gap: "20px", margin: "15px 0", border: "1px solid #ddd", padding: "10px",borderRadius: "8px",}}>
    <img
      src={item.image}
      alt={item.name}
      style={{width: "100px",height: "100px", objectFit: "cover",}}/>
    <div>
      <Typography variant="h6">{item.name}</Typography>
      <Typography>₹{item.price}</Typography>
      <Button variant="outlined"color="error"onClick={() => removeFromCart(item.id)}sx={{ mt: 1 }}>Remove</Button>
    </div>
  </div>
))}
<Typography variant="h6" sx={{ mt: 2 }}>Total: ₹{total}</Typography>
      <Button variant="contained"color="error"onClick={clearCart}sx={{ mt: 2 }}> Clear Cart</Button>
    </Container>
  );
}
export default CartPage;