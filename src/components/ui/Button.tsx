import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type SharedProps = {
  variant?: "primary" | "secondary" | "outline";
};

type ButtonProps = SharedProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

type ButtonLinkProps = SharedProps &
  AnchorHTMLAttributes<HTMLAnchorElement>;

function classes(variant: SharedProps["variant"] = "primary", className = "") {
  return `button button-${variant} ${className}`.trim();
}

export function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  return (
    <button className={classes(variant, className)} {...props} />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={classes(variant, className)} {...props} />
  );
}
