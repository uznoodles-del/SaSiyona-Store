import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <header className="flex justify-between items-center px-10 py-1">
      <Link to="/" className="flex items-center">
        <img src="./store-logo-svg.svg" alt="site logo" className="rounded-[50px] m-[10px]" width={70}/>
        <span className="text-xl font-bold">Store</span>
      </Link>
      <nav className="flex gap-4 items-center">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Product</NavLink>
        <NavLink to="/contact">Contact</NavLink> 
        <NavLink to="/about">About</NavLink> 
      </nav>
    </header>
  );
}

export default Navbar;
