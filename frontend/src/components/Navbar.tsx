import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { id: 1, label: "Popular", path: "/popular" },
  { id: 2, label: "Shows", path: "/shows" },
  { id: 3, label: "Movies", path: "/movies" },
];

// Renders the sticky top navigation bar with search and auth controls.
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  // Navigates to the search results page for the entered query.
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    navigate(`/query/${encodeURIComponent(trimmed)}`);
    setIsOpen(false);
  };

  // Signs the user out and returns to the home page.
  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate("/");
  };

  // Closes the mobile navigation menu.
  const closeMenu = () => setIsOpen(false);

  // Renders the shared search input form for desktop and mobile layouts.
  const renderSearchBox = () => (
    <form
      onSubmit={handleSearch}
      className="flex w-full items-center rounded-full bg-slate-800 ring-1 ring-slate-700 focus-within:ring-2 focus-within:ring-indigo-500 transition"
    >
      <input
        type="text"
        value={query}
        placeholder="Search movies & shows..."
        onChange={(e) => setQuery(e.target.value)}
        className="h-10 w-full min-w-0 bg-transparent pl-4 text-sm text-white placeholder-slate-400 outline-none"
      />
      <button
        type="submit"
        aria-label="Submit search"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-300 hover:text-white transition cursor-pointer"
      >
        <Search size={18} />
      </button>
    </form>
  );

  // Renders navigation links styled for either the desktop bar or mobile menu.
  const renderLinks = (mobile: boolean) => {
    const linkClass = mobile
      ? "block rounded-md px-3 py-2.5 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
      : "rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition";
    const buttonClass = mobile
      ? `${linkClass} w-full text-left cursor-pointer`
      : `${linkClass} cursor-pointer`;
    const onSelect = mobile ? closeMenu : undefined;

    return (
      <>
        {NAV_ITEMS.map((item) => (
          <li key={item.id}>
            <Link className={linkClass} to={item.path} onClick={onSelect}>
              {item.label}
            </Link>
          </li>
        ))}
        {isAuthenticated ? (
          <>
            <li>
              <Link className={linkClass} to="/favorites" onClick={onSelect}>
                Favorites
              </Link>
            </li>
            <li>
              <button type="button" onClick={handleLogout} className={buttonClass}>
                Logout
              </button>
            </li>
          </>
        ) : (
          <li>
            <Link className={linkClass} to="/login" onClick={onSelect}>
              Login
            </Link>
          </li>
        )}
      </>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          <span className="shrink-0 text-xl font-bold tracking-wider text-white">
            <Link to="/" onClick={closeMenu}>
              Vidsurion
            </Link>
          </span>

          <div className="hidden md:flex flex-1 justify-center">
            <div className="w-full max-w-md">{renderSearchBox()}</div>
          </div>

          <ul className="hidden md:flex items-center gap-1">{renderLinks(false)}</ul>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white focus:outline-none transition cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900">
          <div className="px-4 pt-4">{renderSearchBox()}</div>
          <ul className="px-4 py-3 space-y-1">{renderLinks(true)}</ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
