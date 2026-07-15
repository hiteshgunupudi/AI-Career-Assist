import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Search,
  Bot,
  BarChart3,
  Map,
  Briefcase,
  MessageCircle,
  User,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar() {
  const location = useLocation();

const menus = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    title: "Resume",
    icon: FileText,
    path: "/dashboard/resume",
  },
  {
    title: "Resume Analysis",
    icon: Search,
    path: "/dashboard/resume-analysis",
  },
  {
    title: "Career Advisor",
    icon: Bot,
    path: "/dashboard/career-advisor",
  },
  {
    title: "Skill Gap",
    icon: BarChart3,
    path: "/dashboard/skill-gap",
  },
  {
    title: "Roadmap",
    icon: Map,
    path: "/dashboard/roadmap",
  },
  {
    title: "Jobs",
    icon: Briefcase,
    path: "/dashboard/jobs",
  },
  {
    title: "Interview",
    icon: MessageCircle,
    path: "/dashboard/interview",
  },
  {
    title: "Profile",
    icon: User,
    path: "/dashboard/profile",
  },
];

  return (
    <div className="w-72 min-h-screen bg-slate-900 border-r border-slate-800 p-6">

      <h1 className="text-3xl font-bold text-blue-500 mb-8">
        AI Career Assist
      </h1>

      <div className="space-y-2">

        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              to={item.path}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                location.pathname === item.path
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              {item.title}
            </Link>
          );
        })}

      </div>

      <button className="mt-10 flex w-full items-center gap-3 rounded-xl bg-red-600 px-4 py-3 text-white hover:bg-red-700">
        <LogOut size={20} />
        Logout
      </button>

    </div>
  );
}

export default Sidebar;