import { useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from '../components/DataTable/DataTable';
import SearchBar from '../components/SearchBar/SearchBar';
import Loader from '../components/Loader/Loader';
import usePolling from '../hooks/usePolling';
import useTableData from '../hooks/useTableData';
import { selectEmployees } from '../features/employees/employeeSlice';
import { fetchEmployees } from '../features/employees/employeeThunks';

const field = (key, label) => ({ key, label, value: (e) => e[key] });

export default function EmployeeList() {
  const dispatch = useDispatch();
  const employees = useSelector(selectEmployees);
  const { status, error, lastUpdated } = useSelector((state) => state.employees);

  const columns = useMemo(() => {
    const departments = [...new Set(employees.map((e) => e.company?.department).filter(Boolean))].sort();
    return [
      field('id', 'Employee ID'),
      field('firstName', 'First Name'),
      field('lastName', 'Last Name'),
      field('email', 'Email'),
      { ...field('gender', 'Gender'), options: ['male', 'female', 'other'] },
      field('age', 'Age'),
      field('phone', 'Phone'),
      { key: 'department', label: 'Department', value: (e) => e.company?.department, options: departments },
    ];
  }, [employees]);

  const table = useTableData(employees, columns);
  usePolling(fetchEmployees, 60000);

  return (
    <section>
      <div className="toolbar">
        <SearchBar value={table.search} onChange={table.setSearch} />
        <button type="button" onClick={table.reset}>Reset filters</button>
        <span>
          {lastUpdated && `Last refreshed ${new Date(lastUpdated).toLocaleTimeString()}`}
          {status === 'loading' && lastUpdated && ' (refreshing…)'}
        </span>
      </div>

      {error && (
        <p className="error" role="alert">
          Could not load employees: {error}{' '}
          <button type="button" onClick={() => dispatch(fetchEmployees())}>Retry</button>
        </p>
      )}

      {status === 'loading' && !lastUpdated ? (
        <Loader />
      ) : (
        <>
          <DataTable
            columns={columns}
            rows={table.visible}
            sort={table.sort}
            filters={table.filters}
            onSort={table.toggleSort}
            onFilter={table.setFilter}
          />
          <div className="toolbar">
            <button type="button" disabled={table.page === 1} onClick={() => table.setPage(table.page - 1)}>Previous</button>
            <span>Page {table.page} of {table.pageCount} ({table.total} records)</span>
            <button type="button" disabled={table.page === table.pageCount} onClick={() => table.setPage(table.page + 1)}>Next</button>
          </div>
        </>
      )}
    </section>
  );
}
