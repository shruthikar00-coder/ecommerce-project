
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