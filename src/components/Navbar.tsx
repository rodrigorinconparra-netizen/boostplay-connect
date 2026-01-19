import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <Link 
          to="/" 
          className="block text-center text-lg font-semibold text-foreground hover:text-primary transition-colors"
        >
          Rodrigo Rincón Parra
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
