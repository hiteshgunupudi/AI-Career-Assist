function FeatureCard({ icon, title, description }) {
  return (
    <div className="group rounded-2xl border border-slate-800 bg-slate-900 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-blue-500 hover:shadow-2xl hover:shadow-blue-500/20">
      
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-600 text-2xl text-white">
        {icon}
      </div>

      <h3 className="mb-3 text-2xl font-bold text-white">
        {title}
      </h3>

      <p className="leading-7 text-slate-400">
        {description}
      </p>

      <button className="mt-6 font-semibold text-blue-400 transition group-hover:text-blue-300">
        Learn More →
      </button>
    </div>
  );
}

export default FeatureCard;