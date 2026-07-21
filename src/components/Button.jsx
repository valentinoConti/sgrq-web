export default function Button({ children, onClick, style }) {
  return (
    <button type="button" className="btn" onClick={onClick} style={style}>
      {children}
    </button>
  );
}
