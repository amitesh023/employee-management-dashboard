import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { resetAddStatus } from '../features/employees/employeeSlice';
import { addEmployee } from '../features/employees/employeeThunks';

const empty = { firstName: '', lastName: '', email: '', age: '', gender: 'male', phone: '', department: '' };

const inputs = [
  ['firstName', 'First name'],
  ['lastName', 'Last name'],
  ['email', 'Email', 'email'],
  ['age', 'Age', 'number'],
  ['phone', 'Phone', 'tel'],
  ['department', 'Department (optional)'],
];

function validate(values) {
  const errors = {};
  if (!values.firstName.trim()) errors.firstName = 'First name is required';
  if (!values.lastName.trim()) errors.lastName = 'Last name is required';
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = 'Enter a valid email';
  const age = Number(values.age);
  if (!Number.isInteger(age) || age < 18 || age > 100) errors.age = 'Enter an age between 18 and 100';
  if (!values.phone.trim()) errors.phone = 'Phone is required';
  return errors;
}

export default function AddEmployee() {
  const dispatch = useDispatch();
  const { addStatus, addError } = useSelector((state) => state.employees);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => () => dispatch(resetAddStatus()), [dispatch]);

  const handleChange = ({ target }) => setValues({ ...values, [target.name]: target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const { department, ...rest } = values;
    const payload = Object.fromEntries(Object.entries(rest).map(([k, v]) => [k, v.trim()]));
    const result = await dispatch(
      addEmployee({ ...payload, age: Number(values.age), company: { department: department.trim() } })
    );
    if (addEmployee.fulfilled.match(result)) setValues(empty);
  };

  const handleReset = () => {
    if (!window.confirm('Clear the form?')) return;
    setValues(empty);
    setErrors({});
    dispatch(resetAddStatus());
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h1>Add employee</h1>
      {addStatus === 'succeeded' && <p className="success" role="status">Employee added.</p>}
      {addStatus === 'failed' && <p className="error" role="alert">{addError}</p>}

      {inputs.map(([name, label, type = 'text']) => (
        <label key={name}>
          {label}
          <input name={name} type={type} value={values[name]} onChange={handleChange} aria-invalid={!!errors[name]} />
          {errors[name] && <small className="error">{errors[name]}</small>}
        </label>
      ))}

      <label>
        Gender
        <select name="gender" value={values.gender} onChange={handleChange}>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </label>

      <div className="toolbar">
        <button type="submit" disabled={addStatus === 'loading'}>
          {addStatus === 'loading' ? 'Saving…' : 'Add employee'}
        </button>
        <button type="button" onClick={handleReset}>Reset</button>
      </div>
    </form>
  );
}
