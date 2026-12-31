import { useState } from "react";

const API = import.meta.env.VITE_API_URL;

const styles = {
    page: { width: "100%", minHeight: "100vh", background: "#f4f7fc", padding: "40px 20px", fontFamily: "Arial", boxSizing: "border-box", textAlign: "center" },
  card: { width: "100%", maxWidth: "1600px", minHeight: "830px", margin: "0 auto", background: "#fff", borderRadius: "20px", padding: "50px", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", boxSizing: "border-box", color: "#213547" },
  line: { border: "none", borderTop: "1px solid #eee", margin: "30px 0 20px" },
  select: { width: "375px", maxWidth: "100%", padding: "16px", fontSize: "20px", borderRadius: "10px", background: "#fff", color: "#000", marginBottom: "30px" },
  button: { width: "375px", maxWidth: "100%", padding: "15px", fontSize: "20px", border: "none", borderRadius: "10px", background: "#2563eb", color: "#fff", cursor: "pointer" },
  textarea: { width: "100%", maxWidth: "700px", padding: "12px", fontSize: "16px", borderRadius: "10px", boxSizing: "border-box" },
  result: { marginTop: "30px", background: "#f4f7fc", padding: "25px", borderRadius: "12px", textAlign: "left" },
};

function App() {
  const [domain, setDomain] = useState("data structures");
  const [level, setLevel] = useState("beginner");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const post = async (path, body) => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(API + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Request failed");
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const generateQuestion = async () => {
    const data = await post("/generate-question", { domain, level });
    if (!data) return;
    setQuestion(data.question);
    setAnswer("");
    setResult(null);
  };

  const evaluateAnswer = async () => {
    const data = await post("/evaluate-answer", { question, user_answer: answer });
    if (data) setResult(data.feedback);
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1>Online Interview Assistant</h1>
        <hr style={styles.line} />
        <p style={{ color: "#999" }}>Developed by Reedham Sharma</p>
        <p style={{ color: "#666", fontSize: "20px" }}>
          Practice technical interviews with AI-powered evaluation
        </p>

        <h3>Select Domain</h3>
        <select style={styles.select} value={domain} onChange={(e) => setDomain(e.target.value)}>
          <option value="data structures">Data Structures</option>
          <option value="python">Python</option>
          <option value="databases">Databases</option>
          <option value="soft skills">Soft Skills</option>
        </select>

        <h3>Select Difficulty</h3>
        <select style={{ ...styles.select, width: "325px" }} value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="beginner">Beginner</option>
          <option value="intermediate">Intermediate</option>
          <option value="advanced">Advanced</option>
        </select>

        <div>
          <button style={styles.button} onClick={generateQuestion} disabled={loading}>
            Generate Question
          </button>
        </div>

        {loading && <p>Please wait...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {question && (
          <div style={{ marginTop: "30px" }}>
            <h3>Question:</h3>
            <p>{question}</p>
            <textarea
              rows="5"
              style={styles.textarea}
              placeholder="Type your answer here..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
            <br /><br />
            <button style={styles.button} onClick={evaluateAnswer} disabled={loading || !answer.trim()}>
              Submit Answer
            </button>
          </div>
        )}

        {result && (
          <div style={styles.result}>
            <h3>Evaluation</h3>
            <p><strong>Score:</strong> {result.score}/10</p>
            <p><strong>Strengths:</strong> {result.strengths}</p>
            <p><strong>Weaknesses:</strong> {result.weaknesses}</p>
            <p><strong>Ideal Answer:</strong> {result.ideal_answer}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;