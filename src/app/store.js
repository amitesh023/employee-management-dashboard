import { configureStore } from '@reduxjs/toolkit';
import employees from '../features/employees/employeeSlice';

export const store = configureStore({ reducer: { employees } });
