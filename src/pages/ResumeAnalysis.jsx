import {
  CheckCircle,
  AlertTriangle,
  Target,
  Award,
} from "lucide-react";

function ResumeAnalysis() {
  return (
    <div className="max-w-7xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        Resume Analysis
      </h1>

      <p className="mt-2 text-slate-400">
        AI-powered analysis of your uploaded resume.
      </p>

      {/* Score Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <Award className="text-yellow-400" size={35} />
          <h2 className="mt-4 text-xl font-bold text-white">
            Resume Score
          </h2>
          <p className="text-5xl font-bold text-green-400 mt-4">
            88%
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <Target className="text-blue-400" size={35} />
          <h2 className="mt-4 text-xl font-bold text-white">
            ATS Score
          </h2>
          <p className="text-5xl font-bold text-blue-400 mt-4">
            91%
          </p>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <CheckCircle className="text-green-400" size={35} />
          <h2 className="mt-4 text-xl font-bold text-white">
            Match Rate
          </h2>
          <p className="text-5xl font-bold text-green-400 mt-4">
            85%
          </p>
        </div>

      </div>

      {/* Suggestions */}
      <div className="grid lg:grid-cols-2 gap-8 mt-10">

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <h2 className="text-2xl font-bold text-green-400">
            Strengths
          </h2>

          <ul className="mt-5 space-y-3 text-slate-300">
            <li>✅ Good Resume Structure</li>
            <li>✅ Technical Skills Included</li>
            <li>✅ Professional Summary</li>
            <li>✅ Projects Mentioned</li>
          </ul>
        </div>

        <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
          <h2 className="text-2xl font-bold text-red-400">
            Improvements
          </h2>

          <ul className="mt-5 space-y-3 text-slate-300">
            <li>⚠ Add More Certifications</li>
            <li>⚠ Improve ATS Keywords</li>
            <li>⚠ Add Internship Experience</li>
            <li>⚠ Include GitHub & LinkedIn Links</li>
          </ul>
        </div>

      </div>

      {/* AI Recommendation */}
      <div className="mt-10 bg-slate-900 rounded-2xl border border-slate-800 p-8">

        <AlertTriangle
          className="text-yellow-400"
          size={40}
        />

        <h2 className="text-3xl font-bold text-white mt-5">
          AI Recommendation
        </h2>

        <p className="mt-4 text-slate-300 leading-8">
          Improve your ATS keywords, include cybersecurity
          certifications, and add more project descriptions
          to increase your interview chances.
        </p>

      </div>

    </div>
  );
}

export default ResumeAnalysis;