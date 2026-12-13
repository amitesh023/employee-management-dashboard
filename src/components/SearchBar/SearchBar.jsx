export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search employees"
      aria-label="Search employees"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
