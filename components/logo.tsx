import Image from "next/image";

export function Logo({
  priority = false,
  className = "h-10 w-auto sm:h-12",
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src="/brand/strykeweb-logo-header.png"
      alt="StrykeWeb"
      width={1617}
      height={476}
      priority={priority}
      className={`max-w-full object-contain ${className}`}
    />
  );
}
