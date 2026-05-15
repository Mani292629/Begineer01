// ─── Navbar Layout Component ───────────────────────────────────────────────────
// Concept #8: Basic Routing (React Router) — NavLink active state
// Concept #2: Functional Components with Props

import { NavLink } from "react-router-dom";

const appName    = (import.meta.env.VITE_APP_NAME as string) || "ReactBeg";
const appVersion = (import.meta.env.VITE_APP_VERSION as string) || "1.0.0";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar__inner">

        {/* Brand */}
        <NavLink to="/" className="navbar__brand">
          <div className="navbar__logo">R</div>
          <div className="flex-col">
            <span className="navbar__name">{appName}</span>
            <span className="navbar__version" style={{ fontSize: '0.65rem', color: 'var(--accent-primary)', fontWeight: 600 }}>v{appVersion}</span>
          </div>
        </NavLink>

        {/* Navigation Links */}
        <ul className="navbar__nav">

          <li>
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `navbar__link ${isActive ? "active" : ""}`
              }
            >
              <span className="navbar__link-icon">🏠</span>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/posts"
              className={({ isActive }) =>
                `navbar__link ${isActive ? "active" : ""}`
              }
            >
              <span className="navbar__link-icon">📝</span>
              Posts
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/about"
              className={({ isActive }) =>
                `navbar__link ${isActive ? "active" : ""}`
              }
            >
              <span className="navbar__link-icon">ℹ️</span>
              About
            </NavLink>
          </li>

          <li>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `navbar__link ${isActive ? "active" : ""}`
              }
            >
              <span className="navbar__link-icon">✉️</span>
              Contact
            </NavLink>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
