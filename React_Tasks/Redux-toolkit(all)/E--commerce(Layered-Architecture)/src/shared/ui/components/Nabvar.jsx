import { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import {
  ShoppingBag,
  ShoppingCart,
  Package,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const Navbar = ({ cartCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/main" },
    { name: "Shop", path: "/main/products" },
    { name: "About", path: "/main/about" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    localStorage.removeItem("isLoggedIn");

    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0b10]/95 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <NavLink
          to="/main"
          className="flex items-center gap-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400 text-[#071112] shadow-lg shadow-cyan-400/20">
            <ShoppingBag size={23} strokeWidth={2.5} />
          </div>

          <div>
            <h1 className="text-xl font-black tracking-tight text-white">
              Shop<span className="text-cyan-400">Verse</span>
            </h1>

            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Shop Better
            </p>
          </div>
        </NavLink>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `rounded-lg px-4 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-zinc-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="hidden items-center gap-3 md:flex">
          
          {/* Cart */}
          <NavLink
            to="/main/cart"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-zinc-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
            aria-label="Cart"
          >
            <ShoppingCart size={20} />

            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-cyan-400 px-1 text-[10px] font-black text-[#071112]">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </NavLink>

          {/* Orders */}
          <NavLink
            to="/main/orders"
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:border-cyan-400/40 hover:bg-cyan-400/10 hover:text-cyan-400"
          >
            <Package size={18} />
            Orders
          </NavLink>

          {/* Logout */}
          <button
            onClick={handleLogout}
            className="flex cursor-pointer items-center gap-2 rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-rose-400 active:scale-95"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white md:hidden"
          aria-label="Open menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="border-t border-white/10 bg-[#101016] px-4 py-5 md:hidden">
          
          {/* Mobile Nav Links */}
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    isActive
                      ? "bg-cyan-400/10 text-cyan-400"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Mobile Actions */}
          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
            
            <NavLink
              to="/cart"
              onClick={() => setIsMenuOpen(false)}
              className="relative flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-300"
            >
              <ShoppingCart size={18} />
              Cart

              {cartCount > 0 && (
                <span className="rounded-full bg-cyan-400 px-2 py-0.5 text-[10px] font-black text-[#071112]">
                  {cartCount}
                </span>
              )}
            </NavLink>

            <NavLink
              to="/orders"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-zinc-300"
            >
              <Package size={18} />
              Orders
            </NavLink>

            <button
              onClick={handleLogout}
              className="col-span-2 flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-rose-500 px-4 py-3 text-sm font-bold text-white"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
