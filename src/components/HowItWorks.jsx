import {
  FaUpload,
  FaBrain,
  FaChartLine,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaUpload />,
    title: "Upload Resume",
    description: "Upload your resume in PDF or DOCX format.",
  },
  {
    icon: <FaBrain />,
    title: "AI Analysis",
    description: "AI analyzes your resume and identifies strengths and weaknesses.",
  },
  {
    icon: <FaChartLine />,
    title: "Skill Gap Detection",
    description: "Discover missing skills required for your target career.",
  },
  {
    icon: <FaRocket />,
    title: "Career Roadmap",
    description: "Receive a personalized learning roadmap and job recommendations.",
  },
];

function HowItWorks() {
  return (
    <section className="bg-slate-900 py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="mb-16 text-center">
          <h2 className="text-5xl font-bold text-white">
            How It Works
          </h2>

          <p className="mt-4 text-slate-400 text-lg">
            Four simple steps to accelerate your career.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-800 bg-slate-950 p-8 text-center hover:border-blue-500 transition"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600 text-3xl text-white">
                {step.icon}
              </div>

              <h3 className="mb-3 text-2xl font-semibold text-white">
                {step.title}
              </h3>

              <p className="text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;