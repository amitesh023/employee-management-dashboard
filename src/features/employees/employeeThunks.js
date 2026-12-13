import { createAsyncThunk } from '@reduxjs/toolkit';
import * as service from '../../services/employeeService';

export const fetchEmployees = createAsyncThunk('employees/fetch', async (_, { signal }) => {
  const data = await service.getEmployees(signal);
  return data.users;
});

export const addEmployee = createAsyncThunk(
  'employees/add',
  async (employee, { getState, rejectWithValue }) => {
    const { list, added } = getState().employees;
    const email = employee.email.toLowerCase();
    if ([...list, ...added].some((e) => e.email.toLowerCase() === email)) {
      return rejectWithValue('An employee with this email already exists');
    }
    const saved = await service.createEmployee(employee);
    return { ...employee, ...saved };
  }
);
