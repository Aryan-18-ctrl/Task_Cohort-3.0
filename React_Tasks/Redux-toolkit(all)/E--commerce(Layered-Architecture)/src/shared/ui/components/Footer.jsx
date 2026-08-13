import React from "react";
import { NavLink } from "react-router";
import {
  ShoppingBag,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#09090d]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 py-8 md:flex-row">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400 text-[#071112]">
            <ShoppingBag size={22} />
          </div>

          <div>
            <h2 className="text-xl font-bold text-white">
              Shop<span className="text-cyan-400">Verse</span>
            </h2>

            <p className="text-sm text-zinc-500">
              Shop Smarter, Live Better.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-sm font-medium">
          <NavLink
            to="/"
            className="text-zinc-400 transition hover:text-cyan-400"
          >
            Home
          </NavLink>

          <NavLink
            to="/shop"
            className="text-zinc-400 transition hover:text-cyan-400"
          >
            Shop
          </NavLink>

          <NavLink
            to="/about"
            className="text-zinc-400 transition hover:text-cyan-400"
          >
            About
          </NavLink>
        </div>

        {/* Icons */}
     <div className="flex items-center gap-3">
  <button className="rounded-xl border border-white/10 bg-[#15151d] p-2.5 text-zinc-400 hover:text-cyan-400">
    <Mail size={18} />
  </button>

  <button className="rounded-xl border border-white/10 bg-[#15151d] p-2.5 text-zinc-400 hover:text-cyan-400">
    <Phone size={18} />
  </button>

  <button className="rounded-xl border border-white/10 bg-[#15151d] p-2.5 text-zinc-400 hover:text-cyan-400">
    <MapPin size={18} />
  </button>
</div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10 py-4">
        <p className="text-center text-sm text-zinc-500">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-cyan-400">
            ShopVerse
          </span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;