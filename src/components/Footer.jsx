function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-slate-400 md:flex-row">
        
        <h2 className="text-xl font-bold text-blue-500">
          AI Career Assist
        </h2>

        <p className="text-center">
          © 2026 AI Career Assist. Built for IBM SkillsBuild Internship.
        </p>

        <div className="flex gap-5">
          <a href="#" className="hover:text-blue-400">
            Privacy
          </a>

          <a href="#" className="hover:text-blue-400">
            Terms
          </a>

          <a href="#" className="hover:text-blue-400">
            Contact
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;