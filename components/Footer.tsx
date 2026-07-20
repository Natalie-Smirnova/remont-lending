import { portfolioAuthor } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#101113] text-white/60">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-5 pb-24 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pb-7 sm:pr-28 lg:px-10 lg:pr-28">
        <p>© 2026 РемонтДом · демонстрационный портфолио-кейс.</p>
        <p>
          Дизайн и разработка —{" "}
          <a href={portfolioAuthor.portfolio} target="_blank" rel="noreferrer" className="text-white hover:text-status">
            {portfolioAuthor.name}
          </a>
        </p>
      </div>
    </footer>
  );
}
