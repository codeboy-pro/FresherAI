import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useDispatch, useSelector } from "react-redux";
import {
  FiAlertCircle,
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiFileText,
  FiLock,
  FiRefreshCw,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiUploadCloud,
  FiX,
  FiZap,
} from "react-icons/fi";
import { GiArtificialHive } from "react-icons/gi";
import { PolarAngleAxis, RadialBar, RadialBarChart } from "recharts";

import api from "../utils/axios";
import { setResume } from "../redux/resumeSlice";
import { useCoins as deductCoins } from "../apis/user.api.js";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const themes = {
  green: {
    icon: "bg-emerald-100 text-emerald-700",
    accent: "from-emerald-400 to-teal-500",
    glow: "bg-emerald-100/70",
    tag: "border-emerald-200 bg-emerald-50 text-emerald-700",
    background: "from-emerald-50/80 via-white to-teal-50/60",
  },
  yellow: {
    icon: "bg-amber-100 text-amber-700",
    accent: "from-amber-400 to-orange-500",
    glow: "bg-amber-100/70",
    tag: "border-amber-200 bg-amber-50 text-amber-700",
    background: "from-amber-50/80 via-white to-orange-50/60",
  },
  red: {
    icon: "bg-rose-100 text-rose-700",
    accent: "from-rose-400 to-pink-500",
    glow: "bg-rose-100/70",
    tag: "border-rose-200 bg-rose-50 text-rose-700",
    background: "from-rose-50/80 via-white to-pink-50/60",
  },
  blue: {
    icon: "bg-indigo-100 text-indigo-700",
    accent: "from-indigo-400 to-violet-500",
    glow: "bg-indigo-100/70",
    tag: "border-indigo-200 bg-indigo-50 text-indigo-700",
    background: "from-indigo-50/80 via-white to-violet-50/60",
  },
};

const Navbar = ({ label }) => {
  const navigate = useNavigate();

  return (
    <motion.nav
      id="navi"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 px-3 py-3 backdrop-blur-xl sm:px-8 sm:py-4 lg:px-16"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4">
        <motion.button
          type="button"
          onClick={() => navigate("/dashboard")}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          aria-label="Go to dashboard"
          className="flex min-w-0 items-center gap-2 text-left sm:gap-3"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 sm:h-11 sm:w-11 sm:rounded-2xl">
            <GiArtificialHive className="text-xl sm:text-2xl" />
          </span>

          <span className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Fresher<span className="text-indigo-600">AI</span>
          </span>
        </motion.button>

        <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-4 py-2 sm:flex">
          <FiFileText className="text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-700">{label}</span>
        </div>

        <motion.button
          type="button"
          onClick={() => navigate("/dashboard")}
          whileHover={{ x: -2 }}
          whileTap={{ scale: 0.96 }}
          aria-label="Back to dashboard"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:px-4 sm:text-sm"
        >
          <FiArrowLeft />
          <span className="hidden sm:inline">Dashboard</span>
        </motion.button>
      </div>
    </motion.nav>
  );
};

const BackgroundDecoration = () => (
  <>
    <div className="pointer-events-none absolute -left-40 top-10 h-72 w-72 rounded-full bg-indigo-200/40 blur-3xl sm:h-96 sm:w-96" />
    <div className="pointer-events-none absolute -right-40 top-80 h-72 w-72 rounded-full bg-violet-200/40 blur-3xl sm:h-96 sm:w-96" />
    <div className="pointer-events-none absolute bottom-0 left-1/3 h-56 w-56 rounded-full bg-sky-100/50 blur-3xl sm:h-72 sm:w-72" />
  </>
);

const ScoreRing = ({ score }) => {
  const scoreValue = Math.min(100, Math.max(0, Number(score) || 0));

  const scoreColor =
    scoreValue >= 75 ? "#34d399" : scoreValue >= 50 ? "#fbbf24" : "#fb7185";

  return (
    <div
      role="img"
      aria-label={`Resume score: ${scoreValue} out of 100`}
      className="relative flex h-[180px] w-[180px] max-w-full items-center justify-center sm:h-[210px] sm:w-[210px]"
    >
      <div className="absolute inset-2 rounded-full bg-white/5 blur-xl" />

      <div className="absolute inset-0 flex items-center justify-center">
        <RadialBarChart
          width={180}
          height={180}
          cx="50%"
          cy="50%"
          innerRadius={69}
          outerRadius={82}
          barSize={12}
          data={[{ value: scoreValue }]}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
          <RadialBar
            dataKey="value"
            cornerRadius={20}
            background={{ fill: "rgba(255,255,255,0.13)" }}
            fill={scoreColor}
            isAnimationActive
            animationDuration={1400}
          />
        </RadialBarChart>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, duration: 0.4 }}
          className="text-5xl font-extrabold tracking-tighter text-white sm:text-6xl"
        >
          {scoreValue}
        </motion.span>

        <span className="mt-1 text-[10px] font-bold tracking-[0.18em] text-indigo-200 sm:text-xs">
          OUT OF 100
        </span>
      </div>
    </div>
  );
};

const InsightCard = ({ title, description, icon: Icon, items, color }) => {
  const theme = themes[color] || themes.blue;
  const values = Array.isArray(items) ? items : [];

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className={`group relative min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-gradient-to-br ${theme.background} p-4 shadow-sm transition-shadow hover:shadow-lg sm:rounded-3xl sm:p-7`}
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${theme.accent}`}
      />

      <div
        className={`pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full ${theme.glow} blur-3xl`}
      />

      <div className="relative">
        <div className="flex min-w-0 flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
            <div
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${theme.icon} sm:h-12 sm:w-12 sm:rounded-2xl`}
            >
              <Icon className="text-xl sm:text-2xl" />
            </div>

            <div className="min-w-0">
              <h3 className="break-words text-base font-extrabold tracking-tight text-slate-900 sm:text-xl">
                {title}
              </h3>
              <p className="mt-1 break-words text-xs leading-5 text-slate-500 sm:text-sm">
                {description}
              </p>
            </div>
          </div>

          <span className="shrink-0 rounded-full border border-white/80 bg-white/80 px-3 py-1.5 text-xs font-bold text-slate-600 shadow-sm">
            {values.length} {values.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div className="my-5 h-px bg-slate-200/70" />

        {values.length ? (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex min-w-0 flex-wrap gap-2"
          >
            {values.map((item, index) => (
              <motion.span
                key={`${item}-${index}`}
                variants={fadeUp}
                className={`inline-block max-w-full break-words rounded-xl border px-3 py-2 text-xs font-semibold leading-5 [overflow-wrap:anywhere] sm:text-sm ${theme.tag}`}
              >
                {item}
              </motion.span>
            ))}
          </motion.div>
        ) : (
          <div className="flex items-center gap-3 rounded-xl border border-slate-200/70 bg-white/70 p-4">
            <FiCheckCircle className="shrink-0 text-emerald-500" />
            <p className="text-sm text-slate-500">No information available.</p>
          </div>
        )}
      </div>
    </motion.article>
  );
};

const Scorer = ({ setUser }) => {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isReuploading, setIsReuploading] = useState(false);

  const dispatch = useDispatch();
  const { resume } = useSelector((state) => state.resume);

  const handleFileSelection = (selectedFile) => {
    if (!selectedFile || loading) return;

    setUploadError("");
    setUploadSuccess(false);

    const isPDF =
      selectedFile.type === "application/pdf" ||
      selectedFile.name.toLowerCase().endsWith(".pdf");

    if (!isPDF) {
      setFile(null);
      setUploadError("Please upload a PDF file only.");
      return;
    }

    if (selectedFile.size > 20 * 1024 * 1024) {
      setFile(null);
      setUploadError("File size must be less than 20MB.");
      return;
    }

    setFile(selectedFile);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!loading) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!event.currentTarget.contains(event.relatedTarget)) {
      setIsDragging(false);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);

    const droppedFile = event.dataTransfer.files?.[0];

    if (droppedFile) {
      handleFileSelection(droppedFile);
    }
  };

  const uploadResume = async () => {
    if (!file || loading) return;

    setLoading(true);
    setUploadError("");
    setUploadSuccess(false);

    try {
      let coinResponse;

      try {
        coinResponse = await deductCoins({
          coins: 10,
          action: "resume-scorer",
        });
      } catch (error) {
        setUploadError(
          error?.response?.data?.message ||
            "Unable to use coins. Please check your balance and try again.",
        );
        return;
      }

      if (typeof coinResponse?.interviewCoin === "number") {
        setUser((previous) =>
          previous
            ? {
                ...previous,
                interviewCoin: coinResponse.interviewCoin,
              }
            : previous,
        );
      }

      const formData = new FormData();
      formData.append("resume", file);

      const response = await api.post("/api/resume/upload", formData);
      const analyzedResume = response?.data?.data;

      if (!analyzedResume) {
        throw new Error("The server did not return resume analysis.");
      }

      setUploadSuccess(true);

      await new Promise((resolve) => setTimeout(resolve, 1000));

      dispatch(setResume(analyzedResume));
      setIsReuploading(false);
    } catch (error) {
      console.error("Resume upload failed:", error);

      setUploadError(
        error?.response?.data?.message ||
          error?.message ||
          "Unable to analyze your resume. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  if (resume && !isReuploading) {
    const score = Math.min(100, Math.max(0, Number(resume.score) || 0));

    const scoreLabel =
      score >= 75
        ? "Strong Resume"
        : score >= 50
          ? "Average Resume"
          : "Needs Improvement";

    const scoreBadge =
      score >= 75
        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
        : score >= 50
          ? "border-amber-200 bg-amber-50 text-amber-700"
          : "border-rose-200 bg-rose-50 text-rose-700";

    return (
      <div className="min-h-screen overflow-x-hidden bg-[#f4f6ff] text-slate-900">
        <Navbar label="Resume Scorer" />

        <main className="relative min-h-screen overflow-hidden px-3 py-6 sm:px-6 sm:py-10 lg:px-10">
          <BackgroundDecoration />

          <div className="relative mx-auto w-full max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6 flex min-w-0 flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0">
                <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm sm:text-xs">
                  <FiCheckCircle className="shrink-0" />
                  Analysis Completed
                </div>

                <h1 className="break-words text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl md:text-4xl">
                  Your Resume Insights
                </h1>

                <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
                  Discover your strengths, identify skill gaps, and take the
                  next step toward your career goals.
                </p>
              </div>

              <motion.button
                type="button"
                onClick={() => {
                  setIsReuploading(true);
                  setFile(null);
                  setUploadError("");
                  setUploadSuccess(false);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm font-semibold text-indigo-600 shadow-sm transition hover:bg-indigo-50 hover:shadow-md sm:w-auto sm:shrink-0"
              >
                <FiRefreshCw />
                Re-upload Resume
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-6 flex min-w-0 items-center gap-3 rounded-2xl border border-indigo-100 bg-white/80 p-3 shadow-sm backdrop-blur sm:mb-7 sm:p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-100 to-violet-100 text-indigo-600 sm:h-12 sm:w-12">
                <FiFileText className="text-xl" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 sm:text-xs">
                  Analyzed Resume
                </p>
                <h2 className="mt-1 truncate text-sm font-bold text-slate-800 sm:text-base">
                  {resume.name || "Your Resume"}
                </h2>
              </div>

              <div className="hidden shrink-0 items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:flex">
                <FiCheckCircle />
                Successfully analyzed
              </div>
            </motion.div>

            <motion.section
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-4 shadow-2xl shadow-indigo-200/70 sm:mb-8 sm:rounded-[2rem] sm:p-9 lg:p-10"
            >
              <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />

              <div className="relative grid min-w-0 items-center gap-7 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
                <div className="flex min-w-0 flex-col items-center justify-center border-b border-white/10 pb-6 md:border-b-0 md:border-r md:pb-0 md:pr-10">
                  <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-indigo-100 sm:text-xs">
                    <FiAward className="text-amber-300" />
                    Overall Score
                  </div>

                  <ScoreRing score={score} />

                  <span
                    className={`rounded-full border px-4 py-2 text-xs font-bold ${scoreBadge}`}
                  >
                    {scoreLabel}
                  </span>
                </div>

                <div className="min-w-0 text-center md:text-left">
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-300 sm:text-sm">
                    Your Resume Performance
                  </p>

                  <h2 className="mt-3 break-words text-xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                    {score >= 75
                      ? "You're making a strong impression!"
                      : score >= 50
                        ? "You're on the right track!"
                        : "Let's build a stronger resume!"}
                  </h2>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-indigo-100/75 sm:text-base">
                    Your resume has been evaluated by AI. Explore the feedback
                    below to understand your strengths and opportunities to
                    improve.
                  </p>

                  <div className="mt-6 rounded-2xl border border-white/10 bg-white/10 p-4 text-left backdrop-blur-md sm:p-5">
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-indigo-200">
                        <FiTarget className="text-xl" />
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-indigo-200">
                          AI Suggested Role
                        </p>
                        <p className="mt-1 break-words text-base font-extrabold text-white [overflow-wrap:anywhere] sm:text-lg">
                          {resume.suggestedRole || "Not specified"}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            <div className="grid min-w-0 gap-4 sm:gap-5 md:grid-cols-2">
              <InsightCard
                title="Strengths"
                description="What your resume is doing well"
                icon={FiCheckCircle}
                items={resume.strengths}
                color="green"
              />

              <InsightCard
                title="Weaknesses"
                description="Areas that need your attention"
                icon={FiAlertCircle}
                items={resume.weaknesses}
                color="yellow"
              />

              <div className="min-w-0 md:col-span-2">
                <InsightCard
                  title="Missing Skills"
                  description="Skills to consider learning to strengthen your professional profile"
                  icon={FiZap}
                  items={resume.missingSkills}
                  color="red"
                />
              </div>

              <div className="min-w-0 md:col-span-2">
                <InsightCard
                  title="Recommendations"
                  description="Suggestions to improve your resume and make it more impactful"
                  icon={FiTrendingUp}
                  items={resume.recommendations}
                  color="blue"
                />
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-8 rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-50 via-white to-violet-50 p-5 text-center sm:mt-10 sm:p-6"
            >
              <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <FiTrendingUp className="text-xl" />
              </div>

              <h3 className="text-base font-extrabold text-slate-800">
                Small improvements make a big difference.
              </h3>

              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-500">
                Use these AI-powered insights as a guide to improve your resume
                and move closer to your career goals.
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs font-semibold text-slate-500">
                <span className="flex items-center gap-2">
                  <FiShield className="text-emerald-500" />
                  AI-powered insights
                </span>
                <span className="flex items-center gap-2">
                  <FiCheckCircle className="text-indigo-500" />
                  Personalized feedback
                </span>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f6ff] text-slate-900">
      <Navbar label="Resume Scorer" />

      <main className="relative min-h-[calc(100vh-64px)] overflow-hidden px-3 py-7 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <BackgroundDecoration />

        <div className="relative mx-auto w-full max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-7 text-center sm:mb-10"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700 shadow-sm sm:px-4 sm:text-sm"
            >
              <FiFileText className="shrink-0 text-base" />
              AI Powered Resume Scorer
            </motion.div>

            <h1 className="break-words text-2xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl lg:text-[3.5rem]">
              Your Next Opportunity
              <span className="mt-2 block bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                Starts With Your Resume.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-500 sm:mt-5 sm:text-base sm:leading-8">
              Get a deeper understanding of your resume with AI. Discover your
              strengths, identify skill gaps, and receive actionable
              recommendations to stand out.
            </p>
          </motion.div>

          <div className="grid min-w-0 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-6">
            <motion.section
              initial={{ opacity: 0, y: 25, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative min-w-0 overflow-hidden rounded-3xl border border-indigo-100 bg-white/90 p-4 shadow-xl shadow-indigo-100/60 backdrop-blur-xl sm:rounded-[2rem] sm:p-8 lg:p-9"
            >
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />

              <div className="mb-7">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 sm:text-xs">
                    Your Progress
                  </span>

                  <span className="rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600">
                    Step 1 of 2
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="flex shrink-0 items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-sm font-bold text-white shadow-lg shadow-indigo-200">
                      1
                    </div>
                    <span className="hidden text-sm font-bold text-indigo-700 sm:block">
                      Upload Resume
                    </span>
                  </div>

                  <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-100">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "50%" }}
                      transition={{ duration: 0.8, delay: 0.25 }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-violet-600"
                    />
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-200 bg-white text-sm font-bold text-slate-400">
                      2
                    </div>
                    <span className="hidden text-sm font-medium text-slate-400 sm:block">
                      Analysis
                    </span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Upload your resume
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Choose your resume and let our AI do the analysis.
                </p>
              </div>

              <motion.label
                htmlFor="resume-upload"
                onDragOver={handleDragOver}
                onDragEnter={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                animate={{
                  borderColor: isDragging
                    ? "#6366f1"
                    : file
                      ? "#818cf8"
                      : "#c7d2fe",
                }}
                className={`relative flex min-h-[230px] min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed px-3 py-7 text-center transition-colors sm:min-h-[290px] sm:px-5 ${
                  loading ? "cursor-not-allowed opacity-70" : "cursor-pointer"
                } ${
                  isDragging
                    ? "bg-indigo-100/80"
                    : file
                      ? "bg-gradient-to-br from-indigo-50 to-violet-50"
                      : "bg-gradient-to-br from-indigo-50/70 via-white to-violet-50/70 hover:bg-indigo-50"
                }`}
              >
                <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-200/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-10 h-40 w-40 rounded-full bg-violet-200/40 blur-3xl" />

                <AnimatePresence>
                  {isDragging && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-indigo-600/10 px-4 backdrop-blur-sm"
                    >
                      <FiUploadCloud className="text-4xl text-indigo-600" />
                      <p className="mt-4 text-lg font-extrabold text-indigo-700">
                        Drop your PDF here!
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div
                  animate={
                    isDragging ? { y: -5, scale: 1.05 } : { y: 0, scale: 1 }
                  }
                  className={`relative mb-4 flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl shadow-lg sm:h-[88px] sm:w-[88px] ${
                    file
                      ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-indigo-200"
                      : "bg-white text-indigo-600 shadow-indigo-100"
                  }`}
                >
                  {file ? (
                    <FiFileText className="text-3xl sm:text-4xl" />
                  ) : (
                    <FiUploadCloud className="text-3xl sm:text-4xl" />
                  )}
                </motion.div>

                <div className="relative z-10 w-full min-w-0">
                  {file ? (
                    <>
                      <p className="break-words text-sm font-extrabold text-indigo-700 [overflow-wrap:anywhere] sm:text-lg">
                        {file.name}
                      </p>
                      <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                        <FiCheckCircle className="shrink-0" />
                        PDF selected successfully
                      </div>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-extrabold text-slate-800 sm:text-lg">
                        Drag and drop your resume here
                      </p>
                      <p className="mt-2 text-sm text-slate-500">
                        or{" "}
                        <span className="font-bold text-indigo-600 underline underline-offset-4">
                          browse files
                        </span>{" "}
                        from your device
                      </p>
                    </>
                  )}

                  <p className="mt-4 text-xs font-medium leading-5 text-slate-400">
                    PDF format only · Maximum file size 20MB
                  </p>
                </div>

                <input
                  id="resume-upload"
                  type="file"
                  accept=".pdf,application/pdf"
                  disabled={loading}
                  onChange={(event) => {
                    handleFileSelection(event.target.files?.[0]);
                    event.target.value = "";
                  }}
                  className="sr-only"
                />
              </motion.label>

              <AnimatePresence>
                {file && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, y: 10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: 10 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="flex min-w-0 items-center justify-between gap-2 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3 sm:p-4">
                      <div className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                          <FiFileText className="text-xl" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-slate-800">
                            {file.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {(file.size / (1024 * 1024)).toFixed(2)} MB
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setUploadError("");
                          setUploadSuccess(false);
                        }}
                        disabled={loading}
                        aria-label="Remove selected file"
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-rose-100 hover:text-rose-600 disabled:opacity-50"
                      >
                        <FiX />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {uploadError && (
                <div
                  role="alert"
                  className="mt-4 flex min-w-0 items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 p-3 text-sm font-medium text-rose-600"
                >
                  <FiAlertCircle className="mt-0.5 shrink-0" />
                  <span className="min-w-0 break-words">{uploadError}</span>
                </div>
              )}

              <motion.button
                type="button"
                onClick={uploadResume}
                disabled={!file || loading || uploadSuccess}
                whileHover={file && !loading && !uploadSuccess ? { y: -2 } : {}}
                whileTap={file && !loading ? { scale: 0.98 } : {}}
                className={`mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition sm:py-4 sm:text-base ${
                  uploadSuccess
                    ? "bg-emerald-500 text-white"
                    : !file || loading
                      ? "cursor-not-allowed bg-slate-100 text-slate-400"
                      : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 hover:shadow-xl"
                }`}
              >
                {uploadSuccess ? (
                  <>
                    <FiCheckCircle />
                    Analysis Complete
                  </>
                ) : loading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Analyzing Resume...
                  </>
                ) : (
                  <>
                    Analyze My Resume
                    <FiArrowRight />
                  </>
                )}
              </motion.button>

              {isReuploading && (
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => {
                    setIsReuploading(false);
                    setFile(null);
                    setUploadError("");
                  }}
                  className="mt-3 w-full rounded-xl px-4 py-3 text-sm font-semibold text-slate-500 transition hover:bg-slate-50 hover:text-indigo-600 disabled:opacity-50"
                >
                  Back to previous analysis
                </button>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-slate-100 pt-5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <FiShield className="text-emerald-500" />
                  Secure Resume Upload
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <FiLock className="text-indigo-500" />
                  Protected Processing
                </div>
              </div>
            </motion.section>

            <motion.aside
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-1"
            >
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-5 text-white shadow-xl shadow-indigo-200/60 sm:p-7">
                <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full border border-white/10" />
                <div className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-violet-500/20 blur-3xl" />

                <div className="relative">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300 ring-1 ring-white/15">
                    <FiZap className="text-2xl" />
                  </div>

                  <h3 className="text-xl font-extrabold leading-snug sm:text-2xl">
                    Make every application count.
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-indigo-100/75">
                    Understand how your resume presents your skills and
                    experience before sending it to recruiters.
                  </p>

                  <div className="my-6 h-px bg-white/15" />

                  <div className="space-y-4">
                    {[
                      {
                        icon: FiCheckCircle,
                        title: "Discover your strengths",
                        description:
                          "Identify what makes your profile stand out.",
                        color: "bg-emerald-400/15 text-emerald-300",
                      },
                      {
                        icon: FiTarget,
                        title: "Find skill gaps",
                        description: "Discover skills worth developing.",
                        color: "bg-amber-400/15 text-amber-300",
                      },
                      {
                        icon: FiTrendingUp,
                        title: "Get actionable feedback",
                        description: "Improve your resume with AI suggestions.",
                        color: "bg-sky-400/15 text-sky-300",
                      },
                    ].map(({ icon: Icon, title, description, color }) => (
                      <div key={title} className="flex items-start gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${color}`}
                        >
                          <Icon />
                        </div>

                        <div className="min-w-0">
                          <p className="text-sm font-bold text-white">
                            {title}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-indigo-200/70">
                            {description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-indigo-100 bg-white/80 p-5 shadow-sm backdrop-blur-xl sm:p-7">
                <h3 className="text-sm font-extrabold text-slate-800">
                  Simple 2-step process
                </h3>

                <div className="mt-5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-extrabold text-indigo-700">
                      1
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">
                        Upload your PDF
                      </p>
                      <p className="text-xs text-slate-400">
                        Select your resume
                      </p>
                    </div>
                  </div>

                  <div className="ml-4 h-5 border-l-2 border-dashed border-indigo-200" />

                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-sm font-extrabold text-violet-700">
                      2
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-700">
                        Get your analysis
                      </p>
                      <p className="text-xs text-slate-400">
                        Review your personalized insights
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center text-xs font-medium text-slate-400"
          >
            <span className="flex items-center gap-2">
              <FiCheckCircle className="text-emerald-500" />
              PDF support
            </span>
            <span className="flex items-center gap-2">
              <FiCheckCircle className="text-emerald-500" />
              AI-powered analysis
            </span>
            <span className="flex items-center gap-2">
              <FiCheckCircle className="text-emerald-500" />
              Personalized insights
            </span>
          </motion.div>
        </div>
      </main>
    </div>
  );
};

export default Scorer;
