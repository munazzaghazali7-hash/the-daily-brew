import Link from "next/link";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "solid" | "inverse";
};

export function TextLink({ href, children, tone = "solid" }: TextLinkProps) {
  const tones = {
    solid: "bg-espresso text-cream hover:bg-ink-soft",
    inverse: "bg-cream text-espresso hover:bg-foam",
  };

  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center px-6 text-sm font-medium tracking-wide transition-colors duration-200 ${tones[tone]}`}
    >
      {children}
    </Link>
  );
}
