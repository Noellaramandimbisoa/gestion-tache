import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard" },
  { to: "/projets", label: "Projets" },
  { to: "/equipe", label: "Équipe" },
  { to: "/rapports", label: "Rapports" },
  { to: "/parametres", label: "Paramètres" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const s = {
    nav: {
      width: "95%",
      background: "#1a1814",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 2rem",
      height: "56px",
      position: "relative",
      zIndex: 100,
    },
    logo: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
      textDecoration: "none",
    },
    logoMark: {
      width: "28px",
      height: "28px",
      background: "#c9b97a",
      borderRadius: "6px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    },
    logoName: {
      fontSize: "15px",
      fontWeight: 500,
      color: "#f5f2ec",
      letterSpacing: "0.01em",
    },
    linksWrap: {
      display: "flex",
      alignItems: "center",
      gap: "2px",
      position: "absolute",
      left: "50%",
      transform: "translateX(-50%)",
    },
    right: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    notifBtn: {
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      background: "rgba(255,255,255,0.06)",
      border: "0.5px solid rgba(255,255,255,0.1)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      position: "relative",
    },
    notifDot: {
      position: "absolute",
      top: "7px",
      right: "7px",
      width: "6px",
      height: "6px",
      background: "#c9b97a",
      borderRadius: "50%",
      border: "1.5px solid #1a1814",
    },
    avatar: {
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      background: "#3C3489",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "12px",
      fontWeight: 500,
      color: "#EEEDFE",
      cursor: "pointer",
    },
    mobileToggle: {
      display: "none",
      flexDirection: "column",
      gap: "4px",
      cursor: "pointer",
      padding: "6px",
      background: "none",
      border: "none",
    },
    toggleBar: {
      display: "block",
      width: "20px",
      height: "1.5px",
      background: "#a09a90",
    },
    mobileMenu: {
      display: menuOpen ? "flex" : "none",
      flexDirection: "column",
      gap: "4px",
      padding: "12px",
      background: "#1a1814",
      borderTop: "0.5px solid rgba(255,255,255,0.08)",
    },
  };

  const linkStyle = ({ isActive }) => ({
    fontSize: "13px",
    color: isActive ? "#f5f2ec" : "#a09a90",
    padding: "6px 14px",
    borderRadius: "6px",
    textDecoration: "none",
    background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
    transition: "color 0.15s, background 0.15s",
    whiteSpace: "nowrap",
  });

  const mobileLinkStyle = ({ isActive }) => ({
    fontSize: "14px",
    color: isActive ? "#f5f2ec" : "#a09a90",
    padding: "10px 12px",
    borderRadius: "6px",
    textDecoration: "none",
    background: isActive ? "rgba(255,255,255,0.1)" : "transparent",
  });

  return (
    <>
      <nav style={s.nav}>
        {/* Logo */}
        <a href="/" style={s.logo}>
          <div style={s.logoMark}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <rect x="2" y="2" width="5" height="5" rx="1" fill="#1a1814" />
              <rect x="9" y="2" width="5" height="5" rx="1" fill="#1a1814" />
              <rect x="2" y="9" width="5" height="5" rx="1" fill="#1a1814" />
              <rect x="9" y="9" width="5" height="5" rx="1" fill="#1a1814" opacity="0.4" />
            </svg>
          </div>
          <span style={s.logoName}>Projex</span>
        </a>

        {/* Desktop links */}
        <div style={s.linksWrap}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === "/"} style={linkStyle}>
              {link.label}
            </NavLink>
          ))}
        </div>

        {/* Right side */}
        <div style={s.right}>
          {/* Notification bell */}
          <div style={s.notifBtn} title="Notifications">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
              stroke="#a09a90" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 17H20L18.595 15.595A1 1 0 0118 14.837V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.837a1 1 0 01-.293.707L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <div style={s.notifDot} />
          </div>

          {/* Avatar */}
          <div style={s.avatar} title="Mon profil">AL</div>

          {/* Mobile hamburger */}
          <button
            style={s.mobileToggle}
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Menu"
          >
            <span style={s.toggleBar} />
            <span style={s.toggleBar} />
            <span style={s.toggleBar} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <div style={s.mobileMenu}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            style={mobileLinkStyle}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Responsive style injection */}
      <style>{`
        @media (max-width: 600px) {
          .desktop-links { display: none !important; }
          .mobile-hamburger { display: flex !important; }
        }
      `}</style>
    </>
  );
}