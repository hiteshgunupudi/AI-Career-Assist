import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      alert(res.data.message);

      localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
      );

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 flex items-center justify-center px-6">

      <div className="w-full max-w-md rounded-3xl border border-slate-700 bg-slate-900/80 p-8">

        <h1 className="text-4xl font-bold text-white text-center">
          Welcome Back 👋
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-6"
        >

          <div>
            <label className="text-white">Email</label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4 mt-2">

              <Mail className="h-5 w-5 text-slate-400" />

              <input
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="Enter email"
                className="w-full bg-transparent px-3 py-3 text-white outline-none"
              />

            </div>

          </div>

          <div>

            <label className="text-white">
              Password
            </label>

            <div className="flex items-center rounded-xl border border-slate-700 bg-slate-800 px-4 mt-2">

              <Lock className="h-5 w-5 text-slate-400" />

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                onChange={handleChange}
                placeholder="Enter password"
                className="w-full bg-transparent px-3 py-3 text-white outline-none"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5 text-slate-400" />
                ) : (
                  <Eye className="h-5 w-5 text-slate-400" />
                )}
              </button>

            </div>

          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 py-3 rounded-xl text-white"
          >
            Login
          </button>

          <p className="text-center text-slate-400">

            Don't have an account?

            <Link
              to="/register"
              className="text-blue-400 ml-2"
            >
              Register
            </Link>

          </p>

        </form>

      </div>

    </div>
  );
}

export default Login;