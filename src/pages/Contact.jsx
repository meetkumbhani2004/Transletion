import React from "react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div style={{ padding: "20px" }}>
      <h1>{t("contact.title")}</h1>
      <p>{t("contact.text")}</p>
      <form style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}>
        <input type="text" placeholder="Your Name" style={{ marginBottom: "10px", padding: "8px" }} />
        <input type="email" placeholder="Your Email" style={{ marginBottom: "10px", padding: "8px" }} />
        <textarea placeholder="Message" style={{ marginBottom: "10px", padding: "8px" }} />
        <button type="submit" style={{ background: "#27ae60", color: "white", padding: "10px" }}>Send</button>
      </form>
    </div>
  );
}
