import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_PLUSHIES = [
  { id: 1, name: "Cuddle Bear", seller: "SunnyPlush", price: 29, category: "Cute" },
  { id: 2, name: "Giant Hug Bunny", seller: "BigSofties", price: 49, category: "Giant" },
  { id: 3, name: "Handmade Fox", seller: "CozyCrafts", price: 35, category: "Handmade" },
];

export default function PlushRushApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [isSeller, setIsSeller] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [selectedPlush, setSelectedPlush] = useState(null);

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const addToCart = (plush) => {
    setCart((prev) => [...prev, plush]);
    setShowCart(true);
  };

  const removeFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const subtotal = cart.reduce((sum, p) => sum + p.price, 0);
  const commission = +(subtotal * 0.1).toFixed(2);
  const total = +(subtotal + commission).toFixed(2);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#3B3A36]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <h1 className="text-2xl font-semibold">🧸 PlushRush</h1>
        <nav className="space-x-4 flex items-center">
          <button className="text-sm hover:underline">Browse</button>
          <button onClick={() => setShowCart(true)} className="text-sm hover:underline">
            Cart ({cart.length})
          </button>
          {loggedIn && (
            <button onClick={() => setIsSeller(!isSeller)} className="text-sm hover:underline">
              {isSeller ? "Buyer Mode" : "Seller Mode"}
            </button>
          )}
          {!loggedIn ? (
            <button
              onClick={() => setShowAuth(true)}
              className="px-4 py-2 rounded-full bg-[#F4C6D7] text-sm font-semibold"
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={() => setLoggedIn(false)}
              className="px-4 py-2 rounded-full bg-[#E6E6E6] text-sm font-semibold"
            >
              Log out
            </button>
          )}
        </nav>
      </header>

      {/* Auth Modal */}
      <AnimatePresence>
        {showAuth && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/30 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl p-8 w-full max-w-sm shadow-lg"
            >
              <h3 className="text-xl font-semibold mb-4 text-center">
                Welcome to PlushRush 🧸
              </h3>
              <input
                placeholder="Email address"
                className="w-full mb-3 px-4 py-2 rounded-full border"
              />
              <button
                onClick={() => {
                  setLoggedIn(true);
                  setShowAuth(false);
                }}
                className="w-full px-4 py-2 rounded-full bg-[#C7EDE6] font-semibold"
              >
                Let’s go!
              </button>
              <button
                onClick={() => setShowAuth(false)}
                className="mt-3 text-sm underline w-full"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <section className="px-6 py-16 text-center">
        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl font-bold mb-4"
        >
          Find the perfect plush 🧸
        </motion.h2>
        <p className="max-w-xl mx-auto text-lg text-[#6B6A65]">
          A cozy marketplace for stuffed animals of all shapes, sizes, and stories.
        </p>
      </section>

      {/* Seller Dashboard */}
      {loggedIn && isSeller && (
        <section className="px-6 pb-16 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 shadow"
          >
            <h3 className="text-2xl font-semibold mb-4">Seller Dashboard 🧸</h3>

            <div className="bg-[#F2EFE9] rounded-2xl p-5 mb-6">
              <p className="font-medium mb-1">Welcome to PlushRush Sellers</p>
              <p className="text-sm text-[#6B6A65]">
                Listings are gently reviewed to keep PlushRush safe and cozy.
              </p>
            </div>

            <div className="rounded-2xl border p-5 mb-6">
              <p className="font-medium mb-2">Add a new plush 🧸</p>
              <div className="grid gap-3">
                <input className="px-4 py-2 rounded-full border" placeholder="Plush name" />
                <input
                  className="px-4 py-2 rounded-full border"
                  placeholder="Category (Cute, Giant, Handmade)"
                />
                <input
                  type="number"
                  className="px-4 py-2 rounded-full border"
                  placeholder="Price (USD)"
                />
                <button className="px-4 py-2 rounded-full bg-[#F4C6D7] font-semibold">
                  Submit for review
                </button>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Plush Grid */}
      <section className="px-6 pb-20 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {SAMPLE_PLUSHIES.map((plush) => (
            <motion.div
              key={plush.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-4 shadow relative"
            >
              <button
                onClick={() => toggleFavorite(plush.id)}
                className="absolute top-3 right-3"
              >
                {favorites.includes(plush.id) ? "❤️" : "🤍"}
              </button>
              <motion.div
                whileHover={{ scale: 1.05 }}
                onClick={() => setSelectedPlush(plush)}
                className="h-40 bg-[#F2EFE9] rounded-xl mb-3 flex items-center justify-center text-3xl cursor-pointer"
              >
                🧸
              </motion.div>
              <h4 className="font-semibold">{plush.name}</h4>
              <p className="text-sm text-[#6B6A65]">by {plush.seller}</p>
              <p className="mt-2 font-semibold">${plush.price}.00</p>
              <button
                onClick={() => addToCart(plush)}
                className="mt-3 w-full px-3 py-2 rounded-full bg-[#C7EDE6] font-semibold"
              >
                Add to cart
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Cart */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 bg-black/30 flex justify-end z-50"
          >
            <div className="bg-white w-full max-w-sm h-full p-6 shadow-xl">
              <h3 className="text-xl font-semibold mb-4">Your cart 🛒</h3>

              {cart.map((item, i) => (
                <div key={i} className="flex justify-between mb-2">
                  <span>{item.name}</span>
                  <button
                    onClick={() => removeFromCart(i)}
                    className="text-sm underline"
                  >
                    Remove
                  </button>
                </div>
              ))}

              <div className="border-t pt-3 text-sm">
                <p>Subtotal: ${subtotal.toFixed(2)}</p>
                <p>Platform fee (10%): ${commission}</p>
                <p className="font-semibold mb-3">Total: ${total}</p>
                <button
                  onClick={() => alert("Payment successful! 🧸✨ (Simulation)")}
                  className="w-full px-4 py-2 rounded-full bg-[#F4C6D7] font-semibold"
                >
                  Pay securely
                </button>
              </div>

              <button
                onClick={() => setShowCart(false)}
                className="mt-4 text-sm underline w-full"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="bg-white py-6 text-center text-sm text-[#7A7974]">
        © {new Date().getFullYear()} PlushRush · Cozy plushies, happy hearts
      </footer>
    </div>
  );
}
