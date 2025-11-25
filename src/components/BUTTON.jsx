
const Button = ({ text, bg, color, onClick }) => {
  return (
    <button
      className="btn"
      style={{
        backgroundColor: bg || "white",
        color: color || "black",
      }}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;
