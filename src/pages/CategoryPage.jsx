// import { useParams } from "react-router-dom";
// import { products } from "../data/products";
// import ProductCard from "../components/ProductCard";
// import { Grid, Container } from "@mui/material";
// function CategoryPage() {
//   const { categoryName } = useParams();
//   const filteredProducts = products.filter(
//   (product) => product.category.toLowerCase() === categoryName.toLowerCase()
// );
//   return (
//  <Container maxWidth={false} sx={{ mt: 3 }}>
//     <Grid container spacing={1}>
//       {filteredProducts.map((product) => (
//         <Grid size xs={12} sm={6} md={4} lg={3} key={product.id}>
//           <ProductCard product={product} />
//         </Grid>
//       ))}
//     </Grid>
//   </Container>
//   );
// }
// export default CategoryPage;
import { useParams } from "react-router-dom";
import { Container } from "@mui/material";
import ProductList from "../components/ProductList";

function CategoryPage() {
  const { categoryName } = useParams();
  return (
    <Container maxWidth={false} sx={{ mt: 3, px: 2 }}>
      <ProductList search="" category={categoryName} />
    </Container>
  );
}
export default CategoryPage;