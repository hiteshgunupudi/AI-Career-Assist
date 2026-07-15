import {
  CheckCircle,
  XCircle,
  Brain,
  TrendingUp,
} from "lucide-react";

function SkillGap() {
  const currentSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Python",
    "MySQL",
  ];

  const missingSkills = [
    "Docker",
    "Kubernetes",
    "AWS",
    "Spring Boot",
    "CI/CD",
  ];

  return (
    <div className="max-w-7xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        AI Skill Gap Analysis
      </h1>

      <p className="mt-3 text-slate-400">
        Your uploaded resume has been analyzed and compared with current industry requirements.
      </p>

      {/* Resume Status */}

      <div className="mt-8 rounded-2xl border border-green-700 bg-green-900/20 p-6 flex items-center gap-4">

        <CheckCircle
          size={45}
          className="text-green-400"
        />

        <div>

          <h2 className="text-2xl font-bold text-green-400">
            Resume Uploaded Successfully
          </h2>

          <p className="text-green-300 mt-2">
            AI has analyzed your resume and extracted your technical skills.
          </p>

        </div>

      </div>

      {/* Skills */}

      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        {/* Current */}

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

          <h2 className="text-2xl font-bold text-green-400 flex items-center gap-2">
            <CheckCircle />
            Current Skills
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">

            {currentSkills.map((skill) => (
              <span
                key={skill}
                className="bg-green-600 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

        {/* Missing */}

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6">

          <h2 className="text-2xl font-bold text-red-400 flex items-center gap-2">
            <XCircle />
            Missing Skills
          </h2>

          <div className="mt-6 flex flex-wrap gap-3">

            {missingSkills.map((skill) => (
              <span
                key={skill}
                className="bg-red-600 px-4 py-2 rounded-full"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

      </div>

      {/* Career Readiness */}

      <div className="mt-10 rounded-2xl bg-slate-900 border border-slate-800 p-6">

        <div className="flex items-center gap-3">

          <TrendingUp
            className="text-blue-400"
            size={35}
          />

          <h2 className="text-2xl font-bold text-white">
            Career Readiness
          </h2>

        </div>

        <div className="mt-6 h-4 rounded-full bg-slate-700">

          <div className="h-4 w-3/4 rounded-full bg-blue-500"></div>

        </div>

        <p className="mt-4 text-slate-400">
          Overall Readiness:
          <span className="font-bold text-blue-400">
            {" "}75%
          </span>
        </p>

      </div>

      {/* AI Recommendation */}

      <div className="mt-10 rounded-2xl bg-slate-900 border border-slate-800 p-8">

        <div className="flex items-center gap-3">

          <Brain
            size={38}
            className="text-yellow-400"
          />

          <h2 className="text-3xl font-bold text-white">
            AI Recommendation
          </h2>

        </div>

        <p className="mt-5 leading-8 text-slate-300">
          Based on your resume, you are suitable for Full Stack Developer,
          Java Developer, and Cyber Security Analyst roles.
          Learning Docker, AWS, Kubernetes, Spring Boot and CI/CD
          will significantly improve your ATS score and job opportunities.
        </p>

      </div>

    </div>
  );
}

export default SkillGap;