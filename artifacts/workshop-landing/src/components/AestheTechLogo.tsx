interface AestheTechLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function AestheTechLogo({ size = "md", className = "" }: AestheTechLogoProps) {
  const heights = { sm: "h-8", md: "h-11", lg: "h-14" };

  return (
    <img
      src="/aesthetech-logo.png"
      alt="AestheTech Solutions"
      className={`${heights[size]} w-auto object-contain ${className}`}
      draggable={false}
    />
  );
}
