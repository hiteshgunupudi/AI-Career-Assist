function Stats() {
  const stats = [
    { number: "10K+", label: "Students Guided" },
    { number: "500+", label: "Career Roadmaps" },
    { number: "95%", label: "Resume Accuracy" },
    { number: "24/7", label: "AI Assistance" },
  ];

  return (
    <section className="bg-slate-950 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
          {stats.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center transition hover:border-blue-500"
            >
              <h2 className="text-4xl font-bold text-blue-500">
                {item.number}
              </h2>

              <p className="mt-2 text-slate-400">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;