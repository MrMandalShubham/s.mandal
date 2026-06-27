const VALID = ['shipped', 'ongoing', 'active', 'beta'];

/**
 * Reusable project status pill.
 * Styles live in index.css (.status-badge*) so they're shared across
 * the gallery, detail pages, and Phase 3 filter chips.
 */
const ProjectStatusBadge = ({ status = 'shipped', className = '' }) => {
  const s = VALID.includes(status) ? status : 'shipped';
  return (
    <span className={`status-badge status-badge--${s} ${className}`.trim()}>
      <span className="status-badge-dot" aria-hidden="true" />
      {s}
    </span>
  );
};

export default ProjectStatusBadge;
