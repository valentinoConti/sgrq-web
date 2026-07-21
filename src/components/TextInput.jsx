export default function TextInput({ title, value, onChange }) {
  return (
    <div className="q-block">
      <h3 className="q-title">{title}</h3>
      <textarea
        className="text-input"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Escriba aquí.."
        rows={3}
      />
    </div>
  );
}
