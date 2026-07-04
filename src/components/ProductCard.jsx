// import React, { useContext } from "react";
// import { Card, CardContent, CardMedia, Typography, Button } from "@mui/material";
// import { CartContext } from "../context/CartContext";
// import { useNavigate } from "react-router-dom";
// function ProductCard({ product }) {
//   const { addToCart } = useContext(CartContext);
//   const navigate = useNavigate();
//   return (
//     <Card sx={{ width: "100%", height: "100%" }}>
// <img src={product.image} alt={product.name}
//   style={{ width: "100%",height: "250px",objectFit: "contain", backgroundColor: "#f5f5f5"}}
// />
//       <CardContent>
//         <Typography variant="h6">{product.name}</Typography>
//         <Typography>₹{product.price}</Typography>
//         <Button variant="contained" fullWidth sx={{ mt: 1 }}onClick={() => addToCart(product)}>Add to Cart</Button>
//       </CardContent>
//     </Card>
//   );
// }
// export default ProductCard;

import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Button, Card, CardContent, Typography } from "@mui/material";

function ProductCard({product}){
  const {addToCart}=useContext(CartContext)
  const navigate=useNavigate()
  return(
    <Card sx={{width:"100%",height:"100%"}}>
    <img src={product.image} alt={product.name} style={{width:"100%",height:"250px",objectFit:"contain", backgroundColor:"#f5f5f5"}}/>
    <CardContent>
    <Typography variant="h6">{product.name}</Typography> 
    <Typography variant="h6">₹{product.price}</Typography>
    <Button variant="contained" fullWidth sx={{ mt: 1 }} onClick={()=>addToCart(product)}>Add to Cart</Button>
    </CardContent>
    </Card>
  )
}
export default ProductCard