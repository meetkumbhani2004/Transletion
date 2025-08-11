import React from "react";
import woodenCrafts from "../Data/stools";
import { useTranslation } from "react-i18next";
import "./Menu.css";

export default function Menu() {
  const { t } = useTranslation();

  return (
    <div className="menu-container">
      <h1>{t("menu.title")}</h1>
      <div className="craft-grid">
        {woodenCrafts.map((item, index) => (
          <div key={index} className="craft-card">
            <img src={item.image} alt={t(item.name)} className="craft-image" />
            <h3>{t(`menu.${item.name}`)}</h3>
            <p className="craft-price">{t(`menu.${item.price}`)}</p>
            <p className="craft-desc">{t(`menu.${item.description}`)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
