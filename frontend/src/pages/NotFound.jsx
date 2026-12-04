import { Link } from "react-router-dom";
export default function NotFound(){return <div className="empty-page"><h1>404</h1><p>This page does not exist.</p><Link className="button button-primary" to="/">Back to dashboard</Link></div>}
