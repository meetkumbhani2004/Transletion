import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./Navbar.css";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  return (
    <nav className="navbar">
      <div className="logo">WoodenHub</div>
      <div className="links">
        <Link to="/">{t("navbar.home")}</Link>
        <Link to="/menu">{t("navbar.menu")}</Link>
        <Link to="/about">{t("navbar.about")}</Link>
        <Link to="/contact">{t("navbar.contact")}</Link>
        <Link to="/terms">{t("navbar.terms")}</Link>
      </div>
      <select onChange={(e) => i18n.changeLanguage(e.target.value)} defaultValue={i18n.language}>
        <option value="en">English</option>
        <option value="hi">हिंदी</option>
        <option value="fr">Français</option>
        <option value="gj">Gujarai</option>
      </select>
    </nav>
  );
}
