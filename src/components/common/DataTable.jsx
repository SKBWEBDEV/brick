import EmptyState from './EmptyState';

/**
 * columns: [{ key, header, render?(row), className? }]
 * data: array of row objects (must include unique `id` or `key` field)
 */
export default function DataTable({ columns, data, keyField = 'id', emptyMessage = 'No records found' }) {
  if (!data || data.length === 0) {
    return <EmptyState message={emptyMessage} />;
  }

  return (
    <div className="overflow-x-auto scrollbar-thin -mx-4 sm:mx-0">
      <table className="min-w-full divide-y divide-slate-200 dark:divide-navy-700">
        <thead className="bg-slate-50 dark:bg-navy-900/60">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={`table-th ${col.className || ''}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-navy-700/60">
          {data.map((row) => (
            <tr key={row[keyField]} className="hover:bg-slate-50 dark:hover:bg-navy-700/30 transition-colors">
              {columns.map((col) => (
                <td key={col.key} className={`table-td ${col.className || ''}`}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
