
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Gift, Star, Wallet, Package, User, Sparkles
} from "lucide-react";

const gifts = [
  { name: "Golden Star", rarity: "Легендарный", icon: "🌟", price: 500 },
  { name: "Purple Box", rarity: "Эпический", icon: "🎁", price: 250 },
  { name: "Diamond", rarity: "Редкий", icon: "💎", price: 100 },
  { name: "Lucky Star", rarity: "Обычный", icon: "⭐", price: 50 }
];

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <main className="app">
      <header className="header">
        <div className="logo">GIFTY<span>.</span></div>
        <div className="balance">
          <Star size={16} /> 0
        </div>
      </header>

      <section className="hero">
        <div className="hero-label">
          <Sparkles size={15} /> DIGITAL GIFTS
        </div>
        <h1>Твоя коллекция<br />начинается здесь</h1>
        <p>Открывай каталог и собирай уникальные подарки.</p>
        <div className="hero-gift">🎁</div>
      </section>

      <section className="section">
        <div className="section-title">
          <h2>Каталог подарков</h2>
          <span>GIFTY COLLECTION</span>
        </div>

        <div className="gifts">
          {gifts.map((gift, i) => (
            <motion.div
              className="gift-card"
              key={gift.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="gift-icon">{gift.icon}</div>
              <h3>{gift.name}</h3>
              <p>{gift.rarity}</p>
              <strong>{gift.price} ⭐</strong>
            </motion.div>
          ))}
        </div>
      </section>

      <nav className="navigation">
        <button onClick={() => setPage("home")}>
          <Gift /> Главная
        </button>
        <button onClick={() => setPage("inventory")}>
          <Package /> Инвентарь
        </button>
        <button onClick={() => setPage("profile")}>
          <User /> Профиль
        </button>
      </nav>

      {page !== "home" && (
        <div className="overlay">
          {page === "inventory" ? "Твой инвентарь пока пуст" : "Твой профиль"}
        </div>
      )}
    </main>
  );
}
