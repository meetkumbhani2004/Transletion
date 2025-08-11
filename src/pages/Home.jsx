

import bgImage from "../bg.jpg"
import { useTranslation } from "react-i18next";
import "./Home.css";


export default function Home() {
  const { t } = useTranslation();


  return (
    <div>
       
     <div
        className="hero"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "left",
          justifyContent: "center",
          color: "white",
          textAlign: "left",
          borderRadius:"10px",
        }}
      >
        <div className="main-header">
          <h1 style={{  fontWeight: "bold" }} className="header-h">{t("home.welcome")}</h1>
      <p style={{   fontWeight:"revert-layer" }} className="Header-p"> {t("home.tagline")}</p>
        

        
        </div>
       </div>
      </div>
  )
}

