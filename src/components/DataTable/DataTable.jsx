export default function DataTable({ columns, rows, sort, filters, onSort, onFilter }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} aria-sort={sort.key !== col.key ? 'none' : sort.dir === 1 ? 'ascending' : 'descending'}>
                <button type="button" className="sort" onClick={() => onSort(col.key)}>
                  {col.label} {sort.key === col.key && (sort.dir === 1 ? '▲' : '▼')}
                </button>
              </th>
            ))}
          </tr>
          <tr>
            {columns.map((col) => {
              const props = {
                value: filters[col.key] || '',
                onChange: (e) => onFilter(col.key, e.target.value),
                'aria-label': `Filter by ${col.label}`,
              };
              return (
                <th key={col.key}>
                  {col.options ? (
                    <select {...props}>
                      <option value="">All</option>
                      {col.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <input {...props} placeholder="Filter" />
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((col) => <td key={col.key}>{col.value(row)}</td>)}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={columns.length}>No employees match your search or filters.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
