import { AppBar, Toolbar, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="static">
      <Toolbar  sx={{
      display: "flex",
      justifyContent:"space-between",
      gap: 10,
    }}>
        <Button color="inherit" component={Link} to="/">Home</Button>
        <Button color="inherit" component={Link} to="/category/Women" >Women</Button>
        <Button color="inherit" component={Link}to="/category/Gadgets">Gadgets</Button>
        <Button color="inherit"component={Link}to="/category/Cosmetics">Cosmetics</Button>
        <Button color="inherit"component={Link}to="/cart">Cart</Button>
      </Toolbar>
    </AppBar>
  );
}
export default Navbar;