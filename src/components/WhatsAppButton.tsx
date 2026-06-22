"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/data/portfolio";
import { WhatsAppIcon } from "./icons";

const defaultMessage = encodeURIComponent(
  `Hi ${personalInfo.name.split(" ")[0]}, I found your portfolio and would like to connect.`
);

const whatsappUrl = `https://wa.me/${personalInfo.whatsapp}?text=${defaultMessage}`;

export default function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="whatsapp-fab group"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/30" />
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-shadow group-hover:shadow-[#25D366]/50">
        <WhatsAppIcon size={28} />
      </span>
      <span className="whatsapp-tooltip">Chat on WhatsApp</span>
    </motion.a>
  );
}
