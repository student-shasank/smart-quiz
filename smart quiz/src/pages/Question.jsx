export default function Question({ data, onAnswer }) {
  return (
    <div className="container">
      <h3>{data.question}</h3>

      {data.options.map((opt, i) => (
        <button key={i} onClick={() => onAnswer(opt)}>
          {opt}
        </button>
      ))}
    </div>
  );
}
