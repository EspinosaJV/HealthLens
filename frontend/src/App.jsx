import { useState } from "react";
import api from "./api/client";

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!question.trim()) return;

    setLoading(true);
    setResponse(null);

    try {
      const result = await api.post("/api/question", {
        question: question,
      });

      setResponse(result.data);
    } catch (error) {
      setResponse({
        message: "Unable to connect to the HealthLens backend.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border5-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold">HealthLens</h1>
        <p className="text-sm text-slate-400">
          Evidence-based health information
        </p>
      </header>

      <main className="mx-auto max-w-3xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-4xl font-bold">
            Understand your health.
          </h2>

          <p className="mt-4 text-slate-400">
            Ask a health-related question and explore evidence from trusted medical sources.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-2">
          <label className="mb-3 block font-medium">
            What would you like to know?
          </label>

          <textarea
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="Example: Does drinking cold water cause a sore throat?"
            rows={5}
            className="w-full rounded-xl border border-slate-700 bg-slate-900 p-4 text-white placeholder-slate-500 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-xl bg-blue-600 py-3 font-semibold transition hover:bg-blue-500 disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze Question"}
          </button>
        </form>

        {response && (
          <div className="mt-8 rounded-xl border border-slate-700 bg-slate-900 p-6">
            <h3 className="text-lg font-semibold text-white">
              HealthLens Response
            </h3>

            <p className="mt-3 text-slate-300">
              {response.message}
            </p>

            {response.question && (
              <p className="mt-3 text-sm text-slate-400">
                Submitted question: {response.question}
              </p>
            )}
          </div>
        )}

        <p className="mt-6 text-center text-xs text-slate-500">
          HealthLens is an educational tool, not a substitute for professional medical advice.
        </p>
      </main>
    </div>
  );
}

export default App;