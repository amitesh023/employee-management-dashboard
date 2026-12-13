import { useMemo, useState } from 'react';
import useDebounce from './useDebounce';

const PAGE_SIZE = 10;

export default function useTableData(rows, columns) {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const [page, setPage] = useState(1);
  const term = useDebounce(search).trim().toLowerCase();

  const result = useMemo(() => {
    const text = (row, col) => String(col.value(row) ?? '').toLowerCase();

    const filtered = rows.filter(
      (row) =>
        (!term || columns.some((col) => text(row, col).includes(term))) &&
        columns.every((col) => {
          const filter = filters[col.key]?.toLowerCase();
          if (!filter) return true;
          // exact match for dropdowns, otherwise "male" also matches "female"
          return col.options ? text(row, col) === filter : text(row, col).includes(filter);
        })
    );

    const col = columns.find((c) => c.key === sort.key);
    if (col) {
      filtered.sort(
        (a, b) =>
          sort.dir * String(col.value(a) ?? '').localeCompare(String(col.value(b) ?? ''), undefined, { numeric: true })
      );
    }
    return filtered;
  }, [rows, columns, term, filters, sort]);

  const pageCount = Math.max(1, Math.ceil(result.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);

  return {
    search,
    filters,
    sort,
    page: current,
    pageCount,
    total: result.length,
    visible: result.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE),
    setPage,
    setSearch: (value) => {
      setSearch(value);
      setPage(1);
    },
    setFilter: (key, value) => {
      setFilters((prev) => ({ ...prev, [key]: value }));
      setPage(1);
    },
    toggleSort: (key) => setSort((prev) => ({ key, dir: prev.key === key ? -prev.dir : 1 })),
    reset: () => {
      setSearch('');
      setFilters({});
      setSort({ key: null, dir: 1 });
      setPage(1);
    },
  };
}
