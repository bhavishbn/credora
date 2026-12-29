import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "./button";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.16 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const cardsVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.24 },
  },
};

const cardItemVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0 },
};

export function FinancialHero({
  title,
  description,
  buttonText,
  onButtonClick,
  imageUrl1,
  imageUrl2,
  className = "",
}) {
  return (
    <section className={`financial-hero ${className}`}>
      <div className="financial-hero-grid" />
      <div className="financial-hero-wash" />
      <motion.div
        className="financial-hero-inner"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <div className="financial-hero-copy">
          <motion.h1 variants={itemVariants}>{title}</motion.h1>
          <motion.p variants={itemVariants}>{description}</motion.p>
          <motion.div variants={itemVariants}>
            <Button size="lg" className="financial-hero-button" onClick={onButtonClick}>
              {buttonText}
              <ArrowRight size={18} />
            </Button>
          </motion.div>
        </div>

        <motion.div className="financial-hero-cards" variants={cardsVariants}>
          <motion.img
            src={imageUrl2}
            alt="CREDORA financial planning preview"
            variants={cardItemVariants}
            whileHover={{ y: -10, rotate: -5, transition: { duration: 0.3 } }}
            className="financial-card financial-card-back"
          />
          <motion.img
            src={imageUrl1}
            alt="CREDORA decision dashboard preview"
            variants={cardItemVariants}
            whileHover={{ y: -10, rotate: 5, transition: { duration: 0.3 } }}
            className="financial-card financial-card-front"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
