import React, {useState} from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./PortfolioCard.css";

function PortfolioCard({ project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: "var(--content-bg)",
        borderRadius: "22px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        height: "100%",

        transition: "all 0.25s ease",

        transform: hovered ? "translateY(-8px)" : "translateY(0)",

        boxShadow: hovered
          ? "0 18px 40px rgba(0,0,0,0.18)"
          : "0 10px 25px rgba(0,0,0,0.12)",
      }}
    >
      <img
        src={project.screenshot}
        alt={project.title}
        style={{
          width: "100%",
          height: "220px",
          objectFit: "cover",

          transition: "transform .3s ease",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
      />

      <div
        style={{
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        <h2
          style={{
            margin: 0,
            fontSize: "1.65rem",
            fontWeight: 700,
          }}
        >
          {project.title}
        </h2>

        <div
          style={{
            marginTop: "10px",
            marginBottom: "20px",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <span
            style={{
              backgroundColor: "#e9f3ff",
              color: "#2563eb",
              padding: "6px 14px",
              borderRadius: "999px",
              fontWeight: 600,
              fontSize: ".9rem",

              transform: hovered ? "scale(1.05)" : "scale(1)",
              transition: "all .25s ease",
            }}
          >
            {project.company}
          </span>

          <span
            style={{
              backgroundColor: "#e9f3ff",
              color: "#2563eb",
              padding: "6px 14px",
              borderRadius: "999px",
              fontWeight: 600,
              fontSize: ".9rem",

              transform: hovered ? "scale(1.05)" : "scale(1)",
              transition: "all .25s ease",
            }}
          >
            {project.status}
          </span>
        </div>

        <p
          style={{
            lineHeight: 1.7,
            fontSize: "1rem",
            flexGrow: 1,

            transition: "color .25s ease",
          }}
        >
          {project.description}
        </p>

        <div
          style={{
            display: "flex",
            gap: "18px",
            marginTop: "25px",
          }}
        >
          {project.socialMedia.map((item, index) => (
           <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#2563eb";
                e.currentTarget.style.transform = "scale(1.15)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "#1f2937";
                e.currentTarget.style.transform = "scale(1)";
              }}
              style={{
                color: "var(--page-accent)",
                textDecoration: "none",
                fontSize: "1.8rem",
                transition: "all .25s ease",
              }}
            >
              <FontAwesomeIcon icon={item.icon} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}


export default PortfolioCard;