import { describe, expect, it } from 'vitest';
import reducer from './employeeSlice';
import { addEmployee, fetchEmployees } from './employeeThunks';

const start = () => reducer(undefined, { type: 'init' });

describe('employeeSlice', () => {
  it('ignores a response from an older request', () => {
    let state = reducer(start(), fetchEmployees.pending('first'));
    state = reducer(state, fetchEmployees.pending('second'));
    state = reducer(state, fetchEmployees.fulfilled([{ id: 1 }], 'first'));
    expect(state.list).toEqual([]);
  });

  it('gives added employees unique ids', () => {
    let state = reducer(start(), addEmployee.fulfilled({ id: 209 }, 'a'));
    state = reducer(state, addEmployee.fulfilled({ id: 209 }, 'b'));
    expect(state.added.map((e) => e.id)).toEqual([209, 210]);
  });
});
