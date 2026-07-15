import { Briefcase, MapPin, IndianRupee } from "lucide-react";

function Jobs() {
  const jobs = [
    {
      company: "Google",
      role: "Cyber Security Analyst",
      location: "Hyderabad",
      salary: "₹12 LPA",
      skills: "Python, Linux, SIEM",
    },
    {
      company: "Microsoft",
      role: "Security Engineer",
      location: "Bengaluru",
      salary: "₹15 LPA",
      skills: "Azure, Networking, SOC",
    },
    {
      company: "IBM",
      role: "AI Security Intern",
      location: "Remote",
      salary: "₹8 LPA",
      skills: "AI, Python, Cloud",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white p-8">

      <h1 className="text-4xl font-bold">
        Job Recommendations
      </h1>

      <p className="mt-2 text-slate-400">
        AI recommended jobs based on your profile.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-3">

        {jobs.map((job, index) => (

          <div
            key={index}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 hover:border-blue-500 transition"
          >

            <Briefcase className="text-blue-400" size={32} />

            <h2 className="mt-4 text-2xl font-bold">
              {job.role}
            </h2>

            <p className="text-blue-400 mt-1">
              {job.company}
            </p>

            <div className="mt-5 space-y-3 text-slate-300">

              <p className="flex items-center gap-2">
                <MapPin size={18} />
                {job.location}
              </p>

              <p className="flex items-center gap-2">
                <IndianRupee size={18} />
                {job.salary}
              </p>

            </div>

            <div className="mt-6">

              <p className="text-sm text-slate-400">
                Skills Required
              </p>

              <p className="mt-2 text-white">
                {job.skills}
              </p>

            </div>

            <button
              className="mt-6 w-full rounded-xl bg-blue-600 py-3 font-semibold hover:bg-blue-700"
            >
              Apply Now
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Jobs;