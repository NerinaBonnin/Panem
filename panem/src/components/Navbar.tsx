import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

export function Navbar() {
    return (
        <header className="hud-navbar">
        <div className="hud-navbar__brand">
            <span className="hud-navbar__title">PANEM // CIS</span>
        </div>

        <nav className="hud-navbar__links" aria-label="Navegación principal">
            <NavLink to="/" end className="hud-nav-link">
            Dashboard
            </NavLink>

            <NavLink to="/tributos" className="hud-nav-link">
            Tributos
            </NavLink>

            <NavLink to="/distritos" className="hud-nav-link">
            Distritos
            </NavLink>

            <NavLink to="/capitolio" className="hud-nav-link">
            El Capitolio
            </NavLink>

            <NavLink to="/juegos" className="hud-nav-link">
            Los Juegos
            </NavLink>
        </nav>
        </header>
    );
}