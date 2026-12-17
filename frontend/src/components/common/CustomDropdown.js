import { Dropdown } from "react-bootstrap";
import "./CustomDropdown.css";

export default function FilterDropdown({ value, options, onChange, label }) {
  const id = `filter-${label.toLowerCase().replace(/\s+/g, "-")}`;
  const selectedOption = options.find(
    (option) => String(option.value) === String(value)
  );

  return (
    <div className="filter-control">
      <label className="filter-label" htmlFor={id}>
        {label}
      </label>

      <Dropdown className="filter-dropdown">
        <Dropdown.Toggle
          id={id}
          className="filter-dropdown-toggle"
          variant="secondary"
        >
          <span>{selectedOption?.label ?? options[0]?.label}</span>
        </Dropdown.Toggle>

        <Dropdown.Menu className="filter-dropdown-menu">
          {options.map((option) => (
            <Dropdown.Item
              as="button"
              type="button"
              key={option.value}
              active={String(option.value) === String(value)}
              onClick={() => onChange(String(option.value))}
            >
              {option.label}
            </Dropdown.Item>
          ))}
        </Dropdown.Menu>
      </Dropdown>
    </div>
  );
}
