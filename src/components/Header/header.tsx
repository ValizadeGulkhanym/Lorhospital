import { useState } from "react";
import { NavLink } from "react-router-dom";
import styles from "./Header.module.css";
import Logo from "../../assets/Logo.svg";
import CallCenter from "../../assets/CallCenter.svg";

const Header = () => {
const [open, setOpen] = useState(false);

const closeMenu = () => setOpen(false);
const linkClass = ({ isActive }: { isActive: boolean }) =>
isActive ? `${styles.active} ${styles.navLink}` : styles.navLink;

return (
<header className={styles.header}>
<div className={styles.container}>
<div className={styles.logo}>
<img src={Logo} alt="LOR Hospital" />
</div>

{/* Desktop nav */}
<nav className={styles.nav}>
<NavLink to="/" className={linkClass}>
Ana Səhifə
</NavLink>
<NavLink to="/services" className={linkClass}>
Xidmətlər
</NavLink>
<NavLink to="/doctors" className={linkClass}>
Həkimlər
</NavLink>
<NavLink to="/education" className={linkClass}>
Referans Eşitmə
</NavLink>
<NavLink to="/news" className={linkClass}>
Xəbərlər
</NavLink>
<NavLink to="/contact" className={linkClass}>
Əlaqə
</NavLink>
</nav>

<div className={styles.actions}>
<input type="text" placeholder="Axtarış" className={styles.search} />

<button className={styles.phone}>
<img src={CallCenter} alt="Call Center" />
</button>

{/* Burger (mobile) */}
<button
style={{ height: "45px" }}
type="button"
className={styles.burger}
aria-label="Menu"
aria-expanded={open}
onClick={() => setOpen((v) => !v)}
>
<span className={styles.burgerLine} />
<span className={styles.burgerLine} />
<span className={styles.burgerLine} />
</button>
</div>
</div>

{/* Mobile dropdown */}
<div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}>
<NavLink to="/" onClick={closeMenu}>
Ana Səhifə
</NavLink>
<NavLink to="/services" onClick={closeMenu}>
Xidmətlər
</NavLink>
<NavLink to="/doctors" onClick={closeMenu}>
Həkimlər
</NavLink>
<NavLink to="/education" onClick={closeMenu}>
Referans Eşitmə
</NavLink>
<NavLink to="/news" onClick={closeMenu}>
Xəbərlər
</NavLink>
<NavLink to="/contact" onClick={closeMenu}>
Əlaqə
</NavLink>
</div>
</header>
);
};

export default Header;
