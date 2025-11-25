export default function Result({ score, total }) {
  return (
    <div className="container">
      <h2>Quiz Finished!</h2>
      <h3>
        Score: {score} / {total}
      </h3>
    </div>
  );
}
