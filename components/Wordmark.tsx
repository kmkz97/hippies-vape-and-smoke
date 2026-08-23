type WordmarkProps = {
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: "text-lg",
  md: "text-xl",
  lg: "text-2xl",
};

export function Wordmark({ size = "md" }: WordmarkProps) {
  return (
    <span className={`wordmark ${sizes[size]} text-cream`}>
      Hippies
      <span className="mt-0.5 block text-[0.55em] font-sans font-semibold tracking-[0.18em] text-sand uppercase">
        Vape and Smoke
      </span>
    </span>
  );
}
