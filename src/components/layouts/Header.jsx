import { Link, NavLink } from "react-router";
import Button from "../shared/Button";

const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-gray-800 text-white">
      <Link to="/">Movie App</Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/movies">Movies</NavLink>
      </nav>

      <Button />
    </header>
  );
};

export default Header;
