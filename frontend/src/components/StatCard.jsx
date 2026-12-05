import "./StatCard.css";

export default function StatCard({ label, value, helper, icon, tone = "green" }) {
  return (
    <article className={`stat-card app-stat-card app-stat-${tone}`}>
      {icon && <span className="stat-icon app-stat-icon" aria-hidden="true">{icon}</span>}
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {helper && <div className="stat-helper">{helper}</div>}
    </article>
  );
}
