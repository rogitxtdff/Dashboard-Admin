function TableHead({ children }) {
  return (
    <thead className="text-[var(--text-muted)]">
      <tr className="border-b border-[var(--border-light)]">
        {children}
      </tr>
    </thead>
  );
}

export default TableHead;
