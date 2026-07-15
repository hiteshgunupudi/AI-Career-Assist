import {
  FileText,
  Bot,
  BarChart3,
  Briefcase,
  CheckCircle,
  Award,
} from "lucide-react";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  const cards = [
    {
      title: "Resume Upload",
      description: "Resume uploaded successfully",
      icon: <FileText size={32} />,
      value: "1 Resume",
    },
    {
      title: "Resume Score",
      description: "AI Resume Score",
      icon: <Award size={32} />,
      value: "88%",
    },
    {
      title: "ATS Score",
      description: "Applicant Tracking Score",
      icon: <BarChart3 size={32} />,
      value: "91%",
    },
    {
      title: "Jobs Recommended",
      description: "Based on your profile",
      icon: <Briefcase size={32} />,
      value: "12 Jobs",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        Welcome Back, {user?.fullname || "User"} 👋
      </h1>

      <p className="mt-2 text-slate-400">
        Your AI Career Dashboard
      </p>

      {/* Status Card */}

      <div className="mt-8 bg-green-900/20 border border-green-600 rounded-2xl p-6 flex items-center gap-4">

        <CheckCircle
          size={40}
          className="text-green-400"
        />

        <div>

          <h2 className="text-2xl font-bold text-white">
            Resume Uploaded Successfully
          </h2>

          <p className="text-green-300">
            Your resume is ready for AI analysis.
          </p>

        </div>

      </div>

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">

        {cards.map((card) => (
          <div
            key={card.title}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-blue-500 transition"
          >
            <div className="text-blue-500">
              {card.icon}
            </div>

            <h2 className="text-2xl font-bold text-white mt-4">
              {card.title}
            </h2>

            <p className="text-slate-400 mt-2">
              {card.description}
            </p>

            <p className="text-3xl font-bold text-blue-400 mt-6">
              {card.value}
            </p>

          </div>
        ))}

      </div>

      {/* AI Recommendation */}

      <div className="mt-10 bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <h2 className="text-2xl font-bold text-white">
          AI Career Recommendation
        </h2>

        <p className="mt-4 text-slate-400 leading-8">
          Based on your resume, you are well suited for
          Full Stack Developer, Java Developer, Cyber Security
          Analyst, and Software Engineer roles.
          Improve Docker, AWS, and System Design skills to
          increase your interview chances.
        </p>

      </div>

    </div>
  );
}

export default Dashboard;