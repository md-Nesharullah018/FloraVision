import { useState } from "react";

import {
  Menu,
  X,
  Search,
  ShoppingBag,
  User,
} from "lucide-react";

const Navbar = ({
  cartItems,
  searchTerm,
  setSearchTerm,
  setCartOpen,
}) => {

  const [mobileMenu, setMobileMenu] =
    useState(false);

  const [searchOpen, setSearchOpen] =
    useState(false);

  const navLinks = [
    {
      id: 1,
      name: "Home",
      path: "#home",
    },

    {
      id: 2,
      name: "Plants Type",
      path: "#plants",
    },

    {
      id: 3,
      name: "More",
      path: "#reviews",
    },

    {
      id: 4,
      name: "Contact",
      path: "#footer",
    },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-5">

        {/* Navbar */}
        <div className="bg-[#232D1F]/80 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 flex items-center justify-between">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2"
          >

            <div className="w-8 h-8 bg-lime-400 rounded-full"></div>

            <h1 className="text-xl font-bold">
              FloraVision.
            </h1>

          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-10">

            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.path}
                className="text-white/70 hover:text-lime-300 transition"
              >
                {link.name}
              </a>
            ))}

          </nav>

          {/* Right Icons */}
          <div className="flex items-center gap-4">

            {/* Search */}
            <button
              onClick={() =>
                setSearchOpen(!searchOpen)
              }
              className="hover:text-lime-300 transition"
            >

              <Search size={20} />

            </button>

            {/* Cart */}
            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-lime-300 transition"
            >

              <ShoppingBag size={20} />

              {/* Cart Count */}
              <span className="absolute -top-2 -right-2 bg-lime-400 text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">

                {cartItems.length}

              </span>

            </button>

            {/* User */}
            <button className="hover:text-lime-300 transition">

              <User size={20} />

            </button>

            {/* Mobile Menu */}
            <button
              className="md:hidden"
              onClick={() =>
                setMobileMenu(!mobileMenu)
              }
            >

              {mobileMenu ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}

            </button>

          </div>

        </div>

        {/* Search Box */}
        {searchOpen && (

          <div className="mt-4 bg-[#232D1F] border border-white/10 rounded-2xl p-4">

            <input
              type="text"
              placeholder="Search plants..."
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              className="w-full bg-transparent outline-none text-white"
            />

          </div>

        )}

        {/* Mobile Menu */}
        {mobileMenu && (

          <div className="md:hidden mt-4 bg-[#232D1F] border border-white/10 rounded-2xl p-5">

            <div className="flex flex-col gap-5">

              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.path}
                  onClick={() =>
                    setMobileMenu(false)
                  }
                  className="text-white/70 hover:text-lime-300 transition"
                >
                  {link.name}
                </a>
              ))}

            </div>

          </div>

        )}

      </div>

    </header>
  );
};

export default Navbar;