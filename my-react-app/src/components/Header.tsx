import { NavLink } from "react-router-dom";

const linkClass =
  "px-4 py-2 text-sm font-medium transition-colors";
const activeClass =
  "text-blue-500 border-b-2 border-blue-500";

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <div className="font-bold text-lg">
          RM
        </div>

        <nav className="flex gap-6">
          <NavLink
            to="/characters"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Characters
          </NavLink>
          <NavLink
            to="/episodes"
            className={({ isActive }) =>
              `${linkClass} ${isActive ? activeClass : ""}`
            }
          >
            Episodes
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
