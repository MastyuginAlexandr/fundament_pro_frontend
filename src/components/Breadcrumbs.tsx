import { Link } from 'react-router-dom';
import '../styles/breadcrumbs.css';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav className="breadcrumbs" aria-label="breadcrumb">
      <ol className="breadcrumbs-list">
        {items.map((item, index) => (
          <li key={index} className="breadcrumbs-item">
            {item.path && index < items.length - 1 ? (
              <Link to={item.path} className="breadcrumbs-link">
                {item.label}
              </Link>
            ) : (
              <span>{item.label}</span>
            )}
            {index < items.length - 1 && (
              <span className="breadcrumbs-separator">›</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

