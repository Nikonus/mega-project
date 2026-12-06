import { Link, NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import Container from "../contener/Container";
import Logo from "../Logo";
import LogoutBtn from "./LogoutBtn";

export default function Header() {
  const authStatus = useSelector((state) => state.auth.status);
  const navItems = [
    { name: "Home", to: "/" },
    ...(authStatus
      ? [{ name: "All posts", to: "/all-posts" }, { name: "Write", to: "/add-post" }]
      : [{ name: "Sign in", to: "/login" }, { name: "Create account", to: "/signup" }]),
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <Container>
        <nav className="flex min-h-16 items-center gap-6">
          <Link to="/" aria-label="Home" className="shrink-0"><Logo width="64px" /></Link>
          <div className="ml-auto flex items-center gap-1 sm:gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"}`
                }
              >
                {item.name}
              </NavLink>
            ))}
            {authStatus && <LogoutBtn />}
          </div>
        </nav>
      </Container>
    </header>
  );
}
