import { Link } from "react-router-dom";
import heroImage from "../assets/hero.png";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-black"
    >
      <div className="mx-auto flex max-w-7xl flex-col-reverse items-center gap-12 px-6 py-24 lg:flex-row lg:justify-between">

        {/* Left Content */}

        <div className="max-w-xl text-center lg:text-left">

          <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-400">
            IBM SkillsBuild AI Project
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white lg:text-6xl">
            AI Career
            <span className="text-blue-500"> Assist</span>
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-400">
            Your intelligent AI-powered career companion.
            Analyze resumes, identify skill gaps, generate personalized
            learning roadmaps, receive job recommendations, and prepare for
            interviews—all in one place.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">

            <Link to="/register">
              <button className="rounded-xl bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700">
                Get Started
              </button>
            </Link>

            <a href="#features">
              <button className="rounded-xl border border-slate-700 px-8 py-3 font-semibold text-white transition hover:border-blue-500 hover:text-blue-400">
                Learn More
              </button>
            </a>

          </div>

        </div>

        {/* Right Image */}

        <div className="flex justify-center">
          <img
            src={heroImage}
            alt="Hero"
            className="w-full max-w-lg drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}

export default Hero;