import {
  BookOpen,
  Award,
  CheckCircle,
  Calendar,
  Target,
  Brain,
} from "lucide-react";

function Roadmap() {
  const roadmap = [
    {
      title: "Week 1",
      task: "Strengthen Programming Fundamentals (Java, Python & Data Structures)",
      icon: <BookOpen className="text-blue-400" />,
    },
    {
      title: "Week 2",
      task: "Master React.js, Tailwind CSS & Modern Frontend Development",
      icon: <BookOpen className="text-blue-400" />,
    },
    {
      title: "Week 3",
      task: "Learn Node.js, Express.js, REST APIs & MySQL",
      icon: <Award className="text-yellow-400" />,
    },
    {
      title: "Week 4",
      task: "Study Docker, GitHub, CI/CD & AWS Cloud Basics",
      icon: <Award className="text-orange-400" />,
    },
    {
      title: "Week 5",
      task: "Practice Cyber Security, Network Security & OWASP Top 10",
      icon: <CheckCircle className="text-green-400" />,
    },
    {
      title: "Week 6",
      task: "Resume Improvement, Mock Interviews & Job Applications",
      icon: <CheckCircle className="text-green-400" />,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        AI Personalized Learning Roadmap
      </h1>

      <p className="mt-2 text-slate-400">
        Your personalized roadmap generated from your uploaded resume,
        skill gap analysis and career goal.
      </p>

      {/* Summary Cards */}

      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <Target
            className="text-blue-400"
            size={35}
          />

          <h2 className="text-xl font-bold text-white mt-4">
            Target Role
          </h2>

          <p className="text-2xl font-bold text-blue-400 mt-3">
            Full Stack Developer
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <Calendar
            className="text-yellow-400"
            size={35}
          />

          <h2 className="text-xl font-bold text-white mt-4">
            Duration
          </h2>

          <p className="text-2xl font-bold text-yellow-400 mt-3">
            6 Weeks
          </p>

        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

          <Award
            className="text-green-400"
            size={35}
          />

          <h2 className="text-xl font-bold text-white mt-4">
            Success Rate
          </h2>

          <p className="text-2xl font-bold text-green-400 mt-3">
            92%
          </p>

        </div>

      </div>

      {/* Roadmap */}

      <div className="mt-10 space-y-6">

        {roadmap.map((item, index) => (

          <div
            key={index}
            className="flex items-start gap-5 rounded-2xl border border-slate-800 bg-slate-900 p-6"
          >

            <div className="rounded-full bg-slate-800 p-3">
              {item.icon}
            </div>

            <div>

              <h2 className="text-xl font-bold text-blue-400">
                {item.title}
              </h2>

              <p className="mt-2 text-slate-300 leading-7">
                {item.task}
              </p>

            </div>

          </div>

        ))}

      </div>

      {/* Progress */}

      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">

        <h2 className="text-2xl font-bold text-white">
          Learning Progress
        </h2>

        <div className="mt-5 h-4 rounded-full bg-slate-700">

          <div className="h-4 w-2/4 rounded-full bg-green-500"></div>

        </div>

        <p className="mt-3 text-slate-400">
          50% Roadmap Completed
        </p>

      </div>

      {/* AI Recommendation */}

      <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-8">

        <div className="flex items-center gap-3">

          <Brain
            className="text-purple-400"
            size={35}
          />

          <h2 className="text-3xl font-bold text-white">
            AI Recommendation
          </h2>

        </div>

        <p className="mt-5 text-slate-300 leading-8">
          Based on your resume, AI recommends improving Docker,
          AWS, Spring Boot, Kubernetes and CI/CD.
          Completing this roadmap can significantly improve your ATS
          score and increase your chances of securing software and
          cyber security roles.
        </p>

      </div>

    </div>
  );
}

export default Roadmap;