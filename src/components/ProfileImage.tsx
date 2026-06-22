"use client";

import Image from "next/image";
import { useState } from "react";
import { personalInfo } from "@/data/portfolio";

type ProfileVariant = "hero" | "avatar";

interface ProfileImageProps {
  className?: string;
  size?: number;
  priority?: boolean;
  variant?: ProfileVariant;
}

const variantStyles: Record<ProfileVariant, string> = {
  hero: "object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]",
  avatar: "object-cover object-[center_22%]",
};

export default function ProfileImage({
  className = "",
  size = 400,
  priority = false,
  variant = "hero",
}: ProfileImageProps) {
  const [error, setError] = useState(false);
  const initials = personalInfo.name
    .split(" ")
    .map((n) => n[0])
    .join("");

  const src = variant === "hero" ? personalInfo.profileHeroImage : personalInfo.profileImage;

  if (error) {
    return (
      <div
        className={`flex items-center justify-center rounded-full bg-gradient-to-br from-[#14b8a6] to-[#2dd4bf] font-display font-bold text-white ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.28 }}
      >
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={personalInfo.name}
      width={size}
      height={Math.round(size * 1.25)}
      priority={priority}
      sizes={variant === "hero" ? "(max-width: 768px) 300px, 420px" : "120px"}
      className={`${variantStyles[variant]} ${className}`}
      onError={() => setError(true)}
    />
  );
}
