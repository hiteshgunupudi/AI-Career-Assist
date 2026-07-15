import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";

import DashboardLayout from "./layouts/DashboardLayout";

import Dashboard from "./pages/Dashboard";
import Resume from "./pages/Resume";
import ResumeAnalysis from "./pages/ResumeAnalysis";
import CareerAdvisor from "./pages/CareerAdvisor";
import SkillGap from "./pages/SkillGap";
import Roadmap from "./pages/Roadmap";
import Jobs from "./pages/Jobs";
import Interview from "./pages/Interview";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard Layout */}

        <Route path="/dashboard" element={<DashboardLayout />}>

          <Route index element={<Dashboard />} />

          <Route path="resume" element={<Resume />} />

          <Route
            path="resume-analysis"
            element={<ResumeAnalysis />}
          />

          <Route
            path="career-advisor"
            element={<CareerAdvisor />}
          />

          <Route path="skill-gap" element={<SkillGap />} />

          <Route path="roadmap" element={<Roadmap />} />

          <Route path="jobs" element={<Jobs />} />

          <Route path="interview" element={<Interview />} />

          <Route path="profile" element={<Profile />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;