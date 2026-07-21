// Single-choice question: pick one option, its value is reported.
export default function RadioVertical({ radioProps, value, onChange, name }) {
  return (
    <div className="q-block">
      <h3 className="q-title">{radioProps.title}</h3>
      <div className="q-options">
        {radioProps.options.map((option, idx) => {
          const selected = value === option.value && value !== undefined;
          return (
            <label
              key={option.label}
              className={`radio-row${selected ? ' selected' : ''}`}
            >
              <input
                type="radio"
                name={name}
                checked={selected}
                onChange={() => onChange(option.value)}
              />
              <span className="radio-dot" aria-hidden="true" />
              <span className="radio-label">{option.label}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}
