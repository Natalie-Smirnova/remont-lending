import type { IconName } from "@/lib/types";

// Набор лёгких линейных иконок для преимуществ и услуг.
const paths: Record<IconName, string> = {
  estimate: "M9 7h6M9 11h6M9 15h4M6 3h12a1 1 0 0 1 1 1v16l-3-2-2 2-2-2-2 2-2-2-3 2V4a1 1 0 0 1 1-1Z",
  contract: "M8 3v4M16 3v4M4 8h16M6 5h12a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1ZM9 13l2 2 4-4",
  clock: "M12 7v5l3 2M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18Z",
  shield: "M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3ZM9 12l2 2 4-4",
  brush: "M9.5 14.5 3 21M14 4l6 6-7 3-2-2 3-7ZM9.5 14.5a3 3 0 1 0-3 3",
  hammer: "M14 7l3 3M5 21l8-8M13 5l6 6-2 2-6-6 2-2ZM10 8l-5 5 3 3 5-5",
  sparkles: "M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3ZM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9L18 15Z",
  key: "M15 7a4 4 0 1 1-4 4M11 11l-6 6v3h3l1-1v-2h2v-2l1-1",
};

export function Icon({
  name,
  className = "",
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
