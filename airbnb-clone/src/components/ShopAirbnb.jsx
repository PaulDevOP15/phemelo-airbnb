import { motion } from "framer-motion";
import "./ShopAirbnb.css";
import giftCard from "../assets/giftcard.png";

const ShopAirbnb = () => {
  return (
    <motion.section
      className="gift-card"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      viewport={{ once: true, amount: 0.4 }}
    >
      <motion.div
        className="gift-card__text"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{
          delay: 0.1,
          duration: 0.7,
        }}
        viewport={{ once: true }}
      >
        <h2>Shop Airbnb Gift Cards</h2>

        <p>
          Give the gift of unforgettable travel experiences to friends and
          family.
        </p>

        <button>Learn More</button>
      </motion.div>

      <motion.div
        className="gift-card__image"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{
          delay: 0.2,
          duration: 0.7,
        }}
        viewport={{ once: true }}
      >
        <img src={giftCard} alt="Gift Card" />
      </motion.div>
    </motion.section>
  );
};

export default ShopAirbnb;
