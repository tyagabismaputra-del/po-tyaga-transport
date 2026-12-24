import { cn } from "../utils/cn";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
}

export default function SectionHeading({ eyebrow, title, description, dark, align = "center" }: Props) {
  return (
    <div
      className={cn(
        "reveal max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
      )}
    >
      <span
        className={cn(
          "inline-block rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em]",
          dark ? "bg-white/10 text-accent-300" : "bg-navy-50 text-navy-600",
        )}
      >
        {eyebrow}
      </span>
      <h2
        className={cn(
          "mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl",
          dark ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn("mt-4 leading-relaxed", dark ? "text-navy-100" : "text-navy-500")}>
          {description}
        </p>
      )}
    </div>
  );
}
