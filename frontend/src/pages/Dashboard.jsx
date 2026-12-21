

import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiAward, FiBarChart2, FiRefreshCw, FiVideo } from "react-icons/fi";
import { FiFileText } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import Sidebar from "../components/Sidebar";
import Statbox from "../components/Statbox";
import InterviewGraph from "../components/InterviewGraph";
import api from "../utils/axios";
import { setResume } from "../redux/resumeSlice";
import { getAllInterviews } from "../apis/interview.api";

const initialStats = {
  totalInterviews: 0,
  totalQuestions: 0,
  completed: 0,
  averageScore: 0,
};

const Dashboard = ({ user, setUser }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [stats, setStats] = useState(initialStats);
  const [technicalData, setTechnicalData] = useState([]);
  const [hrData, setHrData] = useState([]);
  const [technicalCount, setTechnicalCount] = useState(0);
  const [hrCount, setHrCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const loadDashboardData = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      const response = await getAllInterviews();

      if (!response?.success) {
        throw new Error(
          response?.message || "Unable to load interview dashboard data.",
        );
      }

      setStats({
        totalInterviews: response?.stats?.totalInterviews || 0,
        totalQuestions: response?.stats?.totalQuestions || 0,
        completed: response?.stats?.completed || 0,
        averageScore: response?.stats?.averageScore || 0,
      });

      setTechnicalData(
        Array.isArray(response?.technicalData) ? response.technicalData : [],
      );

      setHrData(Array.isArray(response?.hrData) ? response.hrData : []);

      setTechnicalCount(response?.technicalCount || 0);
      setHrCount(response?.hrCount || 0);
    } catch (err) {
      console.error("Unable to load dashboard:", err);

      setError(
        err?.message ||
          "We could not load your interview analytics. Please try again.",
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  const handleLogout = async () => {
    try {
      const response = await api.get("/api/auth/logout");

      if (response.data.success) {
        dispatch(setResume(null));
        setUser(null);
        navigate("/");
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  const firstName = user?.name?.split(" ")[0] || "User";
  const roundedAverageScore = Math.round(stats.averageScore || 0);

  return (
    <div className="flex min-h-screen w-full overflow-x-hidden bg-[#f5f6fc]">
      <Sidebar
        user={user}
        onNewInterview={() => navigate("/interview")}
        onLogout={handleLogout}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <main className="relative min-h-screen min-w-0 flex-1 overflow-hidden bg-[#f5f6fc]">
        <motion.div
          animate={{
            x: [0, 22, 0],
            y: [0, -18, 0],
            opacity: [0.28, 0.52, 0.28],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-40 top-12 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -22, 0],
            y: [0, 20, 0],
            opacity: [0.25, 0.48, 0.25],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-40 top-[380px] h-96 w-96 rounded-full bg-violet-200/40 blur-3xl"
        />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-10 pt-6 sm:px-8 sm:pt-8 lg:px-10 lg:pb-12">
          <motion.header
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex min-h-[100px] flex-col justify-between gap-5 border-b border-slate-200/80 pb-6 sm:flex-row sm:items-end"
          >
            <div className="min-w-0 pl-12 md:pl-0">
              <p className="text-sm font-semibold tracking-wide text-indigo-500">
                Overview
              </p>

              <h1 className="mt-2 truncate text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Hello, {firstName} <span>👋</span>
              </h1>

              <p className="mt-2 text-sm text-slate-500 sm:text-base">
                Track your interview practice and improve with every session.
              </p>
            </div>

            <motion.button
              type="button"
              onClick={() => loadDashboardData(true)}
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              disabled={refreshing}
              aria-label="Refresh dashboard data"
              title="Refresh dashboard data"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm transition hover:border-indigo-200 hover:bg-indigo-50 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
            >
              <motion.span
                animate={refreshing ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  refreshing
                    ? {
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "linear",
                      }
                    : {
                        duration: 0.2,
                      }
                }
                className="flex items-center justify-center"
              >
                <FiRefreshCw className="text-lg" />
              </motion.span>
            </motion.button>
          </motion.header>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-col gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 sm:flex-row sm:items-center sm:justify-between"
            >
              <span>{error}</span>

              <button
                type="button"
                onClick={() => loadDashboardData(true)}
                className="w-fit font-bold underline underline-offset-4"
              >
                Try again
              </button>
            </motion.div>
          )}

          <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <Statbox
              label="Total Interviews"
              value={stats.totalInterviews}
              subHighlight="All Time"
              sub="Interviews Created"
              icon={FiVideo}
              tone="indigo"
              index={0}
              loading={loading}
            />

            <Statbox
              label="Questions Solved"
              value={stats.totalQuestions}
              subHighlight="Answered"
              sub="Across All Interviews"
              icon={FiFileText}
              tone="violet"
              index={1}
              loading={loading}
            />

            <Statbox
              label="Completed"
              value={stats.completed}
              subHighlight={`${stats.totalInterviews} Total`}
              sub="Interviews Finished"
              icon={FiAward}
              tone="amber"
              index={2}
              loading={loading}
            />

            <Statbox
              label="Average Score"
              value={`${roundedAverageScore}/100`}
              subHighlight="Completed Only"
              sub="Average Performance"
              icon={FiBarChart2}
              tone="sky"
              index={3}
              loading={loading}
            />
          </section>

          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35, ease: "easeOut" }}
            className="mt-10"
          >
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-500">
                  Performance
                </p>

                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Interview History
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Compare your technical and HR interview performance.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-2 text-xs font-bold text-indigo-700 shadow-sm">
                <FiBarChart2 />
                AI performance analytics
              </div>
            </div>

            {loading ? (
              <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
                {[0, 1].map((item) => (
                  <div
                    key={item}
                    className="h-[390px] animate-pulse rounded-3xl border border-indigo-100 bg-white"
                  />
                ))}
              </div>
            ) : (
              <InterviewGraph
                technicalData={technicalData}
                technicalCount={technicalCount}
                hrData={hrData}
                hrCount={hrCount}
              />
            )}
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;