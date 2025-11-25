import { useState } from "react";
import { api } from "../api";
import Question from "../components/Question";
import Result from "../components/Result";

export default function Quiz() {
  const [topic, setTopic] = useState("");
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);

  const loadQuiz = async () => {
    const res = await api.post("/generate-quiz", { topic });
    setQuestions(res.data);
  };

  const handleAnswer = (ans) => {
    if (ans === questions[current].answer) setScore(score + 1);
    setCurrent(current + 1);
  };

  if (questions.length === 0)
    return (
      <div className="container">
        <h2>Smart AI Quiz</h2>
        <input
          placeholder="Enter Topic (e.g., JavaScript)"
          onChange={(e) => setTopic(e.target.value)}
        />
        <button onClick={loadQuiz}>Start Quiz</button>
      </div>
    );

  if (current >= questions.length)
    return <Result score={score} total={questions.length} />;

  return (
    <Question data={questions[current]} onAnswer={handleAnswer} />
  );
}
