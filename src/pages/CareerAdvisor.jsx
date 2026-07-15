import { Bot, Send, Sparkles } from "lucide-react";

function CareerAdvisor() {
  const suggestions = [
    "Suggest cybersecurity career paths",
    "Improve my resume",
    "Best certifications for SOC Analyst",
    "How can I prepare for interviews?",
  ];

  return (
    <div className="max-w-6xl mx-auto">

      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          AI Career Advisor 🤖
        </h1>

        <p className="mt-2 text-slate-400">
          Ask anything about careers, jobs, resumes, interviews, or learning.
        </p>
      </div>

      {/* AI Welcome Card */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="flex items-start gap-4">

          <div className="rounded-full bg-blue-600 p-3">
            <Bot size={28} />
          </div>

          <div>

            <h2 className="text-xl font-bold text-white">
              AI Career Assistant
            </h2>

            <p className="mt-3 text-slate-300">
              Hello! 👋 I'm your AI Career Assistant.
              I can help you with resumes, career guidance,
              interview preparation, learning roadmaps,
              cybersecurity careers and job recommendations.
            </p>

          </div>

        </div>

      </div>

      {/* Suggested Questions */}

      <div className="mt-8">

        <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-white">
          <Sparkles className="text-yellow-400" />
          Suggested Questions
        </h2>

        <div className="grid gap-4 md:grid-cols-2">

          {suggestions.map((item) => (
            <button
              key={item}
              className="rounded-xl border border-slate-800 bg-slate-900 p-4 text-left text-slate-300 hover:border-blue-500"
            >
              {item}
            </button>
          ))}

        </div>

      </div>

      {/* Chat Box */}

      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <div className="mb-6 h-72 overflow-y-auto rounded-xl bg-slate-950 p-5">

          <p className="text-slate-400">
            💬 Your conversation with AI will appear here.
          </p>

        </div>

        <div className="flex gap-4">

          <input
            type="text"
            placeholder="Ask your career question..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-5 py-4 text-white outline-none focus:border-blue-500"
          />

          <button className="rounded-xl bg-blue-600 px-6 text-white hover:bg-blue-700">
            <Send />
          </button>

        </div>

      </div>

    </div>
  );
}

export default CareerAdvisor;