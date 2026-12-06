import { Link } from "react-router-dom";
import Logo from "../components/Logo";
import Container from "../components/contener/Container";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <Container>
        <div className="flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link to="/" aria-label="Go to home"><Logo width="76px" /></Link>
            <p className="mt-2 text-sm text-slate-500">A simple space for ideas worth sharing.</p>
          </div>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5 text-sm text-slate-600">
            <Link className="hover:text-blue-600" to="/">Home</Link>
            <Link className="hover:text-blue-600" to="/all-posts">Explore posts</Link>
            <Link className="hover:text-blue-600" to="/login">Sign in</Link>
          </nav>
          <p className="text-xs text-slate-500">© {new Date().getFullYear()} Mega Project</p>
        </div>
      </Container>
    </footer>
  );
}
