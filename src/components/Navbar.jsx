import { NavLink } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar__brand">JobHunt</div>
      <nav className="navbar__links">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `navbar__link${isActive ? ' navbar__link--active' : ''}`
          }
          end
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/all-jobs"
          className={({ isActive }) =>
            `navbar__link${isActive ? ' navbar__link--active' : ''}`
          }
          end
        >
          Tum Basvurular
        </NavLink>
        <NavLink
          to="/add-job"
          className={({ isActive }) =>
            `navbar__link${isActive ? ' navbar__link--active' : ''}`
          }
          end
        >
          Is Ekle
        </NavLink>
      </nav>
      <ThemeToggle />
    </header>
  );
};

export default Navbar;
