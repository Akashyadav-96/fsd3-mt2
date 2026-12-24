function StatusBadge({ status }) {
  const getBadgeClass = () => {
    switch (status) {
      case 'Resolved':
        return 'status-badge status-resolved';
      case 'In Progress':
        return 'status-badge status-in-progress';
      case 'Pending':
      default:
        return 'status-badge status-pending';
    }
  };

  return <span className={getBadgeClass()}>{status || 'Pending'}</span>;
}

export default StatusBadge;
