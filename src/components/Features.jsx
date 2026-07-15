import FeatureCard from "./FeatureCard";
import {
  FaFileAlt,
  FaRobot,
  FaChartLine,
  FaRoad,
  FaBriefcase,
  FaUserTie,
} from "react-icons/fa";

const features = [
  {
    icon: <FaFileAlt />,
    title: "Resume Analyzer",
    description:
      "Analyze resumes with AI and receive instant suggestions to improve ATS score and profile quality.",
  },
  {
    icon: <FaRobot />,
    title: "AI Career Advisor",
    description:
      "Receive personalized career guidance powered by IBM Granite AI based on your skills and goals.",
  },
  {
    icon: <FaChartLine />,
    title: "Skill Gap Detection",
    description:
      "Identify missing technical and soft skills required for your dream career.",
  },
  {
    icon: <FaRoad />,
    title: "Learning Roadmap",
    description:
      "Generate a step-by-step learning roadmap with courses, certifications, and milestones.",
  },
  {
    icon: <FaBriefcase />,
    title: "Job Recommendations",
    description:
      "Discover jobs matching your profile with intelligent AI-powered recommendations.",
  },
  {
    icon: <FaUserTie />,
    title: "Interview Preparation",
    description:
      "Practice HR and technical interviews with AI-generated questions and feedback.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="bg-slate-950 py-24 px-6"
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-16 text-center">

          <h2 className="text-5xl font-bold text-white">
            Features
          </h2>

          <p className="mt-4 text-lg text-slate-400">
            Everything you need to accelerate your career journey.
          </p>

        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              {...feature}
            />
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;