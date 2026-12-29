export default function StatusBadge({ status }) { return <span className={`badge badge-${(status || 'open').toLowerCase()}`}>{status || 'Open'}</span>; }
