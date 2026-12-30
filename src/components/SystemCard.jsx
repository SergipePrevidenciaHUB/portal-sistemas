import { FaArrowUpRightFromSquare } from "react-icons/fa6";
import "./SystemCard.css";

function SystemCard({ title, icon, url }) {
  return (
    <a
      className="system-card"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Abrir ${title} em nova aba`}
    >
      <div className="system-card-icon" aria-hidden="true">
        {icon}
      </div>
      <h3 className="system-card-title">{title}</h3>
      <FaArrowUpRightFromSquare className="system-card-arrow" aria-hidden="true" />
    </a>
  );
}

export default SystemCard;
