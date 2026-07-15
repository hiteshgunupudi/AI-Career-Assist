import {
  User,
  Mail,
  GraduationCap,
  Briefcase,
  Award,
  FileText,
  LogOut,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    alert("Logged Out Successfully");
    navigate("/login");
  };

  return (
    <div className="max-w-6xl mx-auto">

      <h1 className="text-4xl font-bold text-white">
        My Profile
      </h1>

      <p className="mt-2 text-slate-400">
        Manage your personal information and career profile.
      </p>

      <div className="mt-10 rounded-3xl bg-slate-900 border border-slate-800 p-8">

        <div className="flex flex-col md:flex-row items-center gap-8">

          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              user?.fullname || "Student"
            )}&background=2563eb&color=fff&size=180`}
            alt="Profile"
            className="w-40 h-40 rounded-full"
          />

          <div>

            <h2 className="text-3xl font-bold text-white">
              {user?.fullname || "Student"}
            </h2>

            <p className="mt-2 text-slate-400">
              B.Tech Cyber Security Student
            </p>

          </div>

        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">

          <div className="bg-slate-950 rounded-2xl p-5">

            <div className="flex items-center gap-3">
              <Mail className="text-blue-400" />
              <span className="text-white">Email</span>
            </div>

            <p className="mt-3 text-slate-400">
              {user?.email}
            </p>

          </div>

          <div className="bg-slate-950 rounded-2xl p-5">

            <div className="flex items-center gap-3">
              <GraduationCap className="text-green-400" />
              <span className="text-white">Education</span>
            </div>

            <p className="mt-3 text-slate-400">
              B.Tech - Cyber Security
            </p>

          </div>

          <div className="bg-slate-950 rounded-2xl p-5">

            <div className="flex items-center gap-3">
              <Briefcase className="text-yellow-400" />
              <span className="text-white">Experience</span>
            </div>

            <p className="mt-3 text-slate-400">
              Fresher
            </p>

          </div>

          <div className="bg-slate-950 rounded-2xl p-5">

            <div className="flex items-center gap-3">
              <Award className="text-red-400" />
              <span className="text-white">Skills</span>
            </div>

            <p className="mt-3 text-slate-400">
              React, Node.js, Java, Python, MySQL, Cyber Security
            </p>

          </div>

        </div>

        {/* Resume Status */}

        <div className="mt-8 rounded-2xl bg-slate-950 p-5">

          <div className="flex items-center gap-3">

            <FileText className="text-green-400" />

            <h2 className="text-xl font-bold text-white">
              Resume Status
            </h2>

          </div>

          <p className="mt-3 text-green-400 font-semibold">
            ✅ Resume Uploaded Successfully
          </p>

        </div>

        {/* Scores */}

        <div className="grid md:grid-cols-2 gap-6 mt-8">

          <div className="bg-slate-950 rounded-2xl p-6">

            <h2 className="text-xl font-bold text-white">
              Resume Score
            </h2>

            <p className="mt-4 text-5xl font-bold text-green-400">
              88%
            </p>

          </div>

          <div className="bg-slate-950 rounded-2xl p-6">

            <h2 className="text-xl font-bold text-white">
              ATS Score
            </h2>

            <p className="mt-4 text-5xl font-bold text-blue-400">
              91%
            </p>

          </div>

        </div>

        {/* Logout */}

        <button
          onClick={handleLogout}
          className="mt-10 flex items-center gap-3 rounded-xl bg-red-600 px-6 py-3 text-white hover:bg-red-700"
        >
          <LogOut size={20} />
          Logout
        </button>

      </div>

    </div>
  );
}

export default Profile;