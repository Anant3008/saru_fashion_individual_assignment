import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "light";
  className?: string;
};

export function Button({ children, href, onClick, variant = "solid", className = "" }: ButtonProps) {
  const classes = `button button--${variant} ${className}`;
  return href ? (
    <a className={classes} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}>
      {children}
    </a>
  ) : (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
