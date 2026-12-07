import { ThemeToggle } from "./theme-toggle";

export function Header() {
  return (
    <header className="mb-5 flex items-center md:mb-10">
      <span className="whitespace-nowrap font-bold md:text-lg">Muhamad Ali Mousa</span>
      <nav className="flex grow items-center justify-end text-xs">
        <ThemeToggle />
      </nav>
    </header>
  );
}
