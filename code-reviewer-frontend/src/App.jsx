import { useEffect, useState } from "react";
import axios from "axios";
import "prismjs/themes/prism-tomorrow.css";
import prism from "prismjs";
import Editor from "react-simple-code-editor";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(false);
  const [code, setCode] = useState(`Paste your code here`);
  const [review, setReview] = useState("");

  useEffect(() => {
    prism.highlightAll();
  });

  const reviewCode = async () => {
    setLoading(true);
    console.log("Button clicked", import.meta.env.VITE_BACKEND_URL);
    const response = await axios.post(
      `${import.meta.env.VITE_BACKEND_URL}/ai/get-review`,
      { code }
    );
    setLoading(false);
    setReview(response.data);
  };

  // Clears the code input
  const clearCode = () => {
    setCode("");
  };

  // Clears the AI review output
  const clearReview = () => {
    setReview("");
  };

  return (
    <main>
      <div className="left">
        <div className="code">
          <Editor
            value={code}
            onValueChange={(code) => setCode(code)}
            highlight={(code) =>
              prism.highlight(code, prism.languages.javascript, "javascript")
            }
            padding={10}
            style={{
              fontFamily: '"Fira code","Fira mono",monospace',
              fontSize: 12,
              border: "1px solid #ddd",
              borderRadius: "5px",
              height: "100%",
              width: "100%",
            }}
          />
        </div>

        <div className="button-group">
          <div className="review" onClick={reviewCode}>
            Review
          </div>
          <div className="clear" onClick={clearCode}>
            Clear
          </div>
        </div>
      </div>

      <div className="right">
        <div className="review-output">
          {loading && <h4 style={{ color: "white" }}>Loading...</h4>}
          {!loading && (
            <Markdown rehypePlugins={[rehypeHighlight]}>{review}</Markdown>
          )}
        </div>

        <div className="clear-review" onClick={clearReview}>
          Clear
        </div>
      </div>
    </main>
  );
}

export default App;
