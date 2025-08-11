import React from "react";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  return (
    <div style={{ padding: "20px" }}>
      <h1>{t("about.title")}</h1>
      <p>{t("about.text")}</p>
    </div>
  );
}
