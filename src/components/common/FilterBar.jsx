export default function FilterBar({ children, className = '' }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center gap-3 flex-wrap ${className}`}>
      {children}
    </div>
  );
}
