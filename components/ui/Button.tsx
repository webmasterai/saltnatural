import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  href?: string;
  variant?: "primary" | "outline";
  size?: "md" | "lg";
  children: ReactNode;
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  children,
  className = "",
  showArrow = true,
  type = "button",
  onClick,
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus-visible:outline-3 focus-visible:outline-[#EF5B3F] focus-visible:outline-offset-2";

  const variants = {
    primary:
      "bg-[#EF5B3F] text-white shadow-sm hover:bg-[#B5653A] active:scale-[0.99] disabled:opacity-60",
    outline:
      "border border-[#B5653A]/60 bg-white text-[#B5653A] hover:border-[#EF5B3F] hover:bg-[#FFF0E9] hover:text-[#EF5B3F]",
  };

  const sizes = {
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base",
  };

  const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        <span>{children}</span>
        {showArrow && <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      <span>{children}</span>
      {showArrow && <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />}
    </button>
  );
}
