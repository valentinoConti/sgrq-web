// SI/NO checklist: each line is a statement answered SI (its weight) or NO (0).
// `values` is an array parallel to options; each entry is the chosen weight
// (option.value or 0) or undefined if unanswered.
export default function RadioHorizontal({ radioProps, values, onChange, name }) {
  return (
    <div className="q-block">
      <h3 className="q-title">{radioProps.title}</h3>
      {radioProps.options.map((option, idx) => {
        const current = values[idx];
        const isSi = current === option.value && current !== undefined && current !== 0;
        const isNo = current === 0;
        return (
          <div className="sino-row" key={option.label}>
            <span className="sino-label">{option.label}</span>
            <div className="sino-buttons">
              <button
                type="button"
                className={`sino-btn${isSi ? ' active' : ''}`}
                onClick={() => onChange(idx, option.value)}
              >
                SI
              </button>
              <button
                type="button"
                className={`sino-btn${isNo ? ' active' : ''}`}
                onClick={() => onChange(idx, 0)}
              >
                NO
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
