

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { GiArtificialHive } from "react-icons/gi";
import { BsRocketTakeoff } from "react-icons/bs";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiClock,
  FiFileText,
  FiMap,
  FiPlus,
  FiX,
  FiZap,
} from "react-icons/fi";

import { useCoins as deductCoins } from "../apis/user.api.js";
import api from "../utils/axios";
import RoadmapResult from "../components/roadmap/RoadmapResult.jsx";

const PACKAGE_OPTIONS = ["10 LPA", "15 LPA", "20 LPA", "30 LPA", "40 LPA"];
const SUGGESTED_ROLES = [
  "Frontend Developer",
  "Backend Developer",
  "ML Engineer",
];

const Roadmap = ({ setUser }) => {
  const navigate = useNavigate();
  const { resume } = useSelector((state) => state.resume);

  const [historyOpen, setHistoryOpen] = useState(false);
  const [roadmap, setRoadmap] = useState(null);
  const [role, setRole] = useState("");
  const [targetPackage, setTargetPackage] = useState("20 LPA");
  const [useResume, setUseResume] = useState(false);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");

  const getAllRoadmaps = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");

    try {
      const response = await api.get("/api/roadmap/all");

      setHistory(Array.isArray(response.data?.data) ? response.data.data : []);
    } catch (err) {
      console.error("Failed to load roadmap history:", err);

      setHistoryError(
        err.response?.data?.message || "Unable to load your roadmap history.",
      );
    } finally {
      setHistoryLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllRoadmaps();
  }, [getAllRoadmaps]);

  const getRoadmapById = async (id) => {
    setError("");

    try {
      const response = await api.get(`/api/roadmap/${id}`);

      if (!response.data?.data) {
        throw new Error("Roadmap data was not returned.");
      }

      setRoadmap(response.data.data);
      setHistoryOpen(false);
    } catch (err) {
      console.error("Failed to load roadmap:", err);

      setHistoryError(
        err.response?.data?.message ||
          err.message ||
          "Unable to load this roadmap.",
      );
    }
  };

  const handleGenerate = async (event) => {
    event.preventDefault();

    if (!role.trim() || loading) return;

    if (useResume && !resume) {
      setError("Please upload a resume in Resume Scorer first.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let coinResponse;

      try {
        coinResponse = await deductCoins({
          coins: 10,
          action: "roadmap-builder",
        });
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to use coins. Please check your balance and try again.",
        );
        return;
      }

      if (typeof coinResponse?.interviewCoin === "number") {
        setUser((previous) =>
          previous
            ? { ...previous, interviewCoin: coinResponse.interviewCoin }
            : previous,
        );
      }

      const response = await api.post("/api/roadmap/generate", {
        role: role.trim(),
        targetPackage,
        useResume,
        resume: useResume ? resume : undefined,
      });

      if (!response.data?.data) {
        throw new Error("Roadmap data was not returned.");
      }

      setRoadmap(response.data.data);
      getAllRoadmaps();

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      console.error("Failed to generate roadmap:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Unable to generate your roadmap. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleResumeToggle = () => {
    if (!resume && !useResume) {
      setError("Please upload a resume in Resume Scorer first.");
      return;
    }

    setError("");
    setUseResume((previous) => !previous);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f6fc] text-slate-900">
      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 px-4 py-3 backdrop-blur-xl sm:px-6 sm:py-4 lg:px-16"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <motion.button
            type="button"
            onClick={() => navigate("/dashboard")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex min-w-0 items-center gap-2 sm:gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 sm:h-11 sm:w-11 sm:rounded-2xl">
              <GiArtificialHive className="text-xl sm:text-2xl" />
            </span>

            <span className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Fresher<span className="text-indigo-600">AI</span>
            </span>
          </motion.button>

          <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-4 py-2 sm:flex">
            <FiMap className="text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">
              Roadmap Builder
            </span>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              type="button"
              onClick={() => navigate("/dashboard")}
              whileHover={{ x: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Back to dashboard"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:px-4 sm:text-sm"
            >
              <FiArrowLeft />
              <span className="hidden md:inline">Dashboard</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => setHistoryOpen(true)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Open roadmap history"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-3 text-xs font-bold text-white shadow-md shadow-indigo-200/70 transition hover:bg-indigo-700 sm:px-4 sm:text-sm"
            >
              <FiClock />
              <span className="hidden sm:inline">History</span>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <main className="relative px-4 pb-12 pt-8 sm:px-6 sm:pb-16 sm:pt-10 lg:px-10">
        <div className="pointer-events-none absolute -left-40 top-16 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -right-40 top-80 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl sm:h-96 sm:w-96" />

        <div className="relative mx-auto max-w-5xl">
          <AnimatePresence mode="wait">
            {roadmap ? (
              <RoadmapResult
                key={roadmap._id || roadmap.title || "roadmap"}
                roadmap={roadmap}
                onClear={() => {
                  setRoadmap(null);
                  setError("");
                }}
              />
            ) : (
              <motion.section
                key="welcome"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="mx-auto max-w-3xl text-center"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xl shadow-indigo-200/70 sm:h-20 sm:w-20"
                >
                  <BsRocketTakeoff className="text-3xl sm:text-4xl" />
                </motion.div>

                <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                  <FiZap />
                  AI-Powered Roadmap Builder
                </div>

                <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                  Your career goal.
                  <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                    Your learning path.
                  </span>
                </h1>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
                  Choose your target role and package to create a personalized
                  roadmap with clear learning modules and resources.
                </p>

                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {SUGGESTED_ROLES.map((suggestedRole) => (
                    <motion.button
                      key={suggestedRole}
                      type="button"
                      onClick={() => setRole(suggestedRole)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-semibold text-slate-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700 sm:text-sm"
                    >
                      {suggestedRole}
                    </motion.button>
                  ))}
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Generator */}
          <motion.form
            onSubmit={handleGenerate}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="mx-auto mt-8 max-w-3xl rounded-3xl border border-indigo-100 bg-white p-5 shadow-xl shadow-indigo-100/40 sm:mt-10 sm:p-7"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-slate-900">
                  {roadmap ? "Create another roadmap" : "Build your roadmap"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Tell us where you want your career to go.
                </p>
              </div>

              <span className="w-fit rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                10 coins per roadmap
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px]">
              <div>
                <label
                  htmlFor="roadmap-role"
                  className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
                >
                  Target role
                </label>

                <input
                  id="roadmap-role"
                  type="text"
                  value={role}
                  onChange={(event) => setRole(event.target.value)}
                  placeholder="e.g. Backend Developer"
                  disabled={loading}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="target-package"
                  className="mb-2 block text-xs font-bold text-slate-700 sm:text-sm"
                >
                  Target package
                </label>

                <select
                  id="target-package"
                  value={targetPackage}
                  onChange={(event) => setTargetPackage(event.target.value)}
                  disabled={loading}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 disabled:opacity-60"
                >
                  {PACKAGE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handleResumeToggle}
                disabled={loading}
                aria-pressed={useResume}
                className={`inline-flex w-fit items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  useResume
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                    : "border-slate-200 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                } disabled:opacity-60`}
              >
                {useResume ? <FiCheck /> : <FiFileText />}
                {useResume ? "Resume added" : "Use my resume"}
              </button>

              <motion.button
                type="submit"
                disabled={loading || !role.trim()}
                whileHover={!loading && role.trim() ? { y: -2 } : {}}
                whileTap={!loading && role.trim() ? { scale: 0.97 } : {}}
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200/70 transition hover:shadow-indigo-300/70 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                    Generating...
                  </>
                ) : (
                  <>
                    Generate Roadmap
                    <FiArrowRight />
                  </>
                )}
              </motion.button>
            </div>

            {error && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
              >
                {error}
              </p>
            )}
          </motion.form>
        </div>
      </main>

      {/* History drawer */}
      <AnimatePresence>
        {historyOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setHistoryOpen(false)}
              className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 34 }}
              aria-label="Roadmap history"
              className="fixed inset-y-0 right-0 z-[60] flex w-[min(380px,90vw)] flex-col border-l border-indigo-100 bg-white shadow-2xl shadow-slate-900/15"
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    Roadmap History
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Revisit your learning paths.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setHistoryOpen(false)}
                  aria-label="Close history"
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  <FiX className="text-lg" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4">
                {historyError && (
                  <div
                    role="alert"
                    className="mb-3 rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs leading-5 text-rose-700"
                  >
                    {historyError}
                    <button
                      type="button"
                      onClick={getAllRoadmaps}
                      className="ml-2 font-bold underline"
                    >
                      Retry
                    </button>
                  </div>
                )}

                {historyLoading ? (
                  <p className="py-8 text-center text-sm text-slate-400">
                    Loading your roadmaps...
                  </p>
                ) : history.length === 0 ? (
                  <div className="rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 p-6 text-center">
                    <FiMap className="mx-auto text-2xl text-indigo-400" />
                    <p className="mt-3 text-sm font-bold text-slate-700">
                      No roadmaps yet
                    </p>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      Your generated roadmaps will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {history.map((item) => (
                      <motion.button
                        key={item._id}
                        type="button"
                        onClick={() => getRoadmapById(item._id)}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50/50 hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="text-sm font-bold text-slate-800">
                            {item.title || "Untitled roadmap"}
                          </h3>
                          <FiArrowRight className="mt-0.5 shrink-0 text-indigo-400" />
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">
                            {item.targetPackage || "Package not set"}
                          </span>
                          <span className="text-xs text-slate-400">
                            {item.duration || "Duration not set"}
                          </span>
                        </div>

                        {item.createdAt && (
                          <p className="mt-3 text-xs text-slate-400">
                            {new Date(item.createdAt).toLocaleDateString()}
                          </p>
                        )}
                      </motion.button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-slate-100 p-4">
                <button
                  type="button"
                  onClick={() => {
                    setRoadmap(null);
                    setHistoryOpen(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-100 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
                >
                  <FiPlus />
                  Create New Roadmap
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Roadmap;