import { Link } from "react-router-dom";
import "./PageHeader.css";

export default function PageHeader({ title, subtitle, action, breadcrumb }) {
  const breadcrumbs = breadcrumb ? (Array.isArray(breadcrumb) ? breadcrumb : [breadcrumb]) : [];

  return (
    <header className="page-header app-page-header">
      <div className="app-page-heading-copy">
        {breadcrumbs.length > 0 && (
          <nav className="app-breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Workspace</Link></li>
              {breadcrumbs.map((item, index) => {
                const crumb = typeof item === "string" ? { label: item } : item;
                const isLast = index === breadcrumbs.length - 1;
                return (
                  <li key={`${crumb.label}-${index}`}>
                    {crumb.to && !isLast ? <Link to={crumb.to}>{crumb.label}</Link> : <span aria-current={isLast ? "page" : undefined}>{crumb.label}</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action && <div className="app-page-heading-action">{action}</div>}
    </header>
  );
}
