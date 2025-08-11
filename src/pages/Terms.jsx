import React from "react";
import { useTranslation } from "react-i18next";


export default function Terms() {
  const { t } = useTranslation();

  const paragraphs = t("terms.paragraphs", { returnObjects: true });

  return (
    <div style={{ padding: "20px" }}>
      <h1>{t("terms.title")}</h1>
      {paragraphs.map((text, index) => (
        
        <p key={index} style={{ padding:10, alignItems:"center"}}><b style={{fontSize:20, fontWeight:900}}>⇒</b> {text}</p>
      ))}
    </div>
  );
}
