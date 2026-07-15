import { User, Code, Brain } from "lucide-react";

function Interview() {
  const sections = [
    {
      icon: <User size={32} />,
      title: "HR Interview",
      description:
        "Practice common HR questions like Tell me about yourself, strengths, weaknesses, and career goals.",
    },
    {
      icon: <Code size={32} />,
      title: "Technical Interview",
      description:
        "Prepare technical questions related to Cyber Security, Java, Python, Networking, React and Spring Boot.",
    },
    {
      icon: <Brain size={32} />,
      title: "Coding Interview",
      description:
        "Practice coding questions, problem-solving and logical reasoning challenges.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold">
        Interview Preparation
      </h1>

      <p className="mt-2 text-slate-400">
        Prepare for interviews with AI-powered practice sessions.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">

        {sections.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-blue-500"
          >

            <div className="text-blue-400">
              {item.icon}
            </div>

            <h2 className="mt-4 text-2xl font-bold">
              {item.title}
            </h2>

            <p className="mt-3 text-slate-400">
              {item.description}
            </p>

            <button className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700 transition">
              Start Practice
            </button>

          </div>
        ))}

      </div>

      <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">

        <h2 className="text-3xl font-bold">
          AI Mock Interview
        </h2>

        <p className="mt-4 text-slate-400">
          Simulate a real interview with AI and receive feedback on your answers.
        </p>

        <button className="mt-8 rounded-xl bg-green-600 px-8 py-3 font-semibold hover:bg-green-700 transition">
          Start Mock Interview
        </button>

      </div>

    </div>
  );
}

export default Interview;