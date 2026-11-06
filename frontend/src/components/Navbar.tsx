import { useState } from "react";
import { Search, Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router";

let Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const navItems = [
    { id: 0, label: "Home", path: "/" },
    { id: 1, label: "Popular", path: "/popular" },
    { id: 2, label: "Shows", path: "/shows" },
    { id: 3, label: "Movies", path: "/movies" },
  ];

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(query);
    navigate(`/query/${query}`);
  };

  // Reused in desktop bar and mobile menu
  const searchBox = (
    <form
      onSubmit={handleSearch}
      className="flex w-full items-center rounded-full bg-slate-800 ring-1 ring-slate-700 focus-within:ring-2 focus-within:ring-indigo-400 transition"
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
        aria-label="Search"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-slate-300 hover:text-white transition"
      >
        <Search size={18} />
      </button>
    </form>
  );

  return (
    <nav className="sticky top-0 z-50 bg-slate-900 text-white shadow-lg border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <span className="shrink-0 text-xl font-bold tracking-wider text-indigo-400">
            Vidsurion
          </span>

          {/* Desktop search */}
          <div className="hidden md:flex flex-1 justify-center">
            <div className="w-full max-w-md">{searchBox}</div>
          </div>

          {/* Desktop menu */}
          <ul className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
                  to={item.path}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden rounded-md p-2 text-slate-300 hover:bg-slate-800 hover:text-white focus:outline-none transition"
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900">
          <div className="px-4 pt-4">{searchBox}</div>
          <ul className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  className="block rounded-md px-3 py-2.5 text-base font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition"
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
