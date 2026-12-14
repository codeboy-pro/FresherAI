import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowLeft,
  FiAward,
  FiBarChart2,
  FiCheck,
  FiChevronDown,
  FiChevronUp,
  FiDownload,
  FiFileText,
  FiMessageSquare,
  FiTarget,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { GiArtificialHive } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import { useReactToPrint } from "react-to-print";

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

const getScoreTheme = (score) => {
  if (score >= 75) {
    return {
      label: "Strong Performance",
      color: "#34d399",
      badge: "border-emerald-300/30 bg-emerald-400/10 text-emerald-100",
      icon: "bg-emerald-100 text-emerald-700",
      soft: "border-emerald-200 bg-emerald-50/70",
    };
  }

  if (score >= 50) {
    return {
      label: "Promising Foundation",
      color: "#fbbf24",
      badge: "border-amber-300/30 bg-amber-400/10 text-amber-100",
      icon: "bg-amber-100 text-amber-700",
      soft: "border-amber-200 bg-amber-50/70",
    };
  }

  return {
    label: "Growth Opportunity",
    color: "#fb7185",
    badge: "border-rose-300/30 bg-rose-400/10 text-rose-100",
    icon: "bg-rose-100 text-rose-700",
    soft: "border-rose-200 bg-rose-50/70",
  };
};

const ScoreRing = ({ score, color }) => {
  const safeScore = Math.min(100, Math.max(0, Number(score) || 0));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="relative h-[176px] w-[176px] shrink-0">
      <svg
        className="-rotate-90"
        width="176"
        height="176"
        viewBox="0 0 176 176"
      >
        <circle
          cx="88"
          cy="88"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="13"
        />

        <motion.circle
          cx="88"
          cy="88"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="13"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.35, delay: 0.35, ease: "easeOut" }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.35 }}
          className="text-5xl font-extrabold tracking-tighter text-white"
        >
          {safeScore}
        </motion.span>

        <span className="mt-1 text-[10px] font-bold tracking-[0.18em] text-indigo-200">
          OUT OF 100
        </span>
      </div>
    </div>
  );
};

const EmptyState = ({ text }) => (
  <p className="rounded-xl border border-slate-200 bg-white/70 px-4 py-3 text-sm text-slate-500">
    {text}
  </p>
);

const Step3Report = ({ report, user }) => {
  const navigate = useNavigate();
  const reportRef = useRef(null);
  const [expandedQuestion, setExpandedQuestion] = useState(null);

  const questions = Array.isArray(report?.questions) ? report.questions : [];
  const strengths = Array.isArray(report?.strengths) ? report.strengths : [];
  const weaknesses = Array.isArray(report?.weaknesses) ? report.weaknesses : [];
  const recommendations = Array.isArray(report?.recommendations)
    ? report.recommendations
    : [];

  const overallScore = Math.min(
    100,
    Math.max(0, Number(report?.overallScore) || 0),
  );

  const scoreTheme = getScoreTheme(overallScore);

  const averageQuestionScore = useMemo(() => {
    if (!questions.length) return 0;

    const total = questions.reduce(
      (sum, question) => sum + (Number(question?.feedback?.score) || 0),
      0,
    );

    return Math.round(total / questions.length);
  }, [questions]);

  const printReport = useReactToPrint({
    contentRef: reportRef,
    documentTitle: `${report?.role || "Interview"}-Interview-Report`,
    pageStyle: `
      @page {
        size: A4;
        margin: 12mm;
      }

      html,
      body {
        margin: 0 !important;
        padding: 0 !important;
        background: #ffffff !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }

      .report-screen-nav {
        display: none !important;
      }

      .report-page {
        padding: 0 !important;
        background: #ffffff !important;
      }

      #interview-report-document {
        width: 100% !important;
        max-width: none !important;
        background: #ffffff !important;
      }

      .question-toggle-icon {
        display: none !important;
      }

      .question-details {
        display: block !important;
        height: auto !important;
        max-height: none !important;
        opacity: 1 !important;
        overflow: visible !important;
      }

      .print-break-avoid {
        break-inside: avoid;
        page-break-inside: avoid;
      }
    `,
  });

  const formatText = (value) => {
    if (!value) return "Not available";
    return value.charAt(0).toUpperCase() + value.slice(1);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f6fc] text-slate-900">
      {/* Same Navbar Style as Resume Scorer / Resume Builder */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="report-screen-nav sticky top-0 z-40 flex w-full items-center justify-between border-b border-slate-200/70 bg-white/80 px-5 py-4 backdrop-blur-xl sm:px-8 lg:px-16"
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/dashboard")}
          className="flex min-w-0 cursor-pointer items-center gap-3"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70">
            <GiArtificialHive className="text-2xl" />
          </div>

          <span className="truncate text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Fresher<span className="text-indigo-600">AI</span>
          </span>
        </motion.div>

        <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-4 py-2 sm:flex">
          <FiFileText className="text-indigo-600" />
          <span className="text-sm font-semibold text-indigo-700">
            Interview Report
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <motion.button
            type="button"
            onClick={() => navigate("/dashboard")}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-600 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-600 sm:px-4 sm:text-sm"
          >
            <FiArrowLeft />
            <span className="hidden sm:inline">Dashboard</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={printReport}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-bold text-white shadow-md shadow-indigo-200/70 transition hover:bg-indigo-700 sm:px-4 sm:text-sm"
          >
            <FiDownload />
            <span className="hidden sm:inline">Download</span>
          </motion.button>
        </div>
      </motion.nav>

      <main className="report-page relative px-4 py-7 sm:px-6 sm:py-10 lg:px-10">
        <motion.div
          animate={{
            x: [0, 18, 0],
            y: [0, -14, 0],
            opacity: [0.28, 0.5, 0.28],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -left-40 top-16 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl"
        />

        <motion.div
          animate={{
            x: [0, -18, 0],
            y: [0, 16, 0],
            opacity: [0.25, 0.48, 0.25],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute -right-40 top-[460px] h-96 w-96 rounded-full bg-violet-200/40 blur-3xl"
        />

        <div
          id="interview-report-document"
          ref={reportRef}
          className="relative mx-auto max-w-7xl"
        >
          <motion.section
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mb-7 flex flex-col justify-between gap-5 sm:mb-9 sm:flex-row sm:items-end"
          >
            <motion.div variants={fadeUp}>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                <FiAward />
                Interview Completed
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                Your Interview Report
              </h1>

              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500 sm:text-base">
                Here is a detailed breakdown of your interview performance and
                the next areas to focus on.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="rounded-full border border-indigo-100 bg-white px-3 py-2 text-xs font-bold text-indigo-700 shadow-sm">
                {formatText(report?.type)} Interview
              </span>

              <span className="rounded-full border border-violet-100 bg-white px-3 py-2 text-xs font-bold text-violet-700 shadow-sm">
                {report?.role || "Target Role"}
              </span>
            </motion.div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: "easeOut" }}
            className="print-break-avoid relative mb-7 overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-6 shadow-2xl shadow-indigo-200/70 sm:mb-9 sm:p-9 lg:p-10"
          >
            <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-8 -top-16 h-60 w-60 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-36 left-1/3 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-indigo-500/20 blur-3xl" />

            <div className="relative grid items-center gap-8 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
              <div className="flex flex-col items-center justify-center border-b border-white/10 pb-8 md:border-b-0 md:border-r md:pb-0 md:pr-10">
                <div className="mb-4 flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-100">
                  <FiTarget className="text-amber-300" />
                  Overall Score
                </div>

                <ScoreRing score={overallScore} color={scoreTheme.color} />

                <span
                  className={`mt-3 rounded-full border px-3 py-1.5 text-xs font-bold ${scoreTheme.badge}`}
                >
                  {scoreTheme.label}
                </span>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-200">
                  Performance overview
                </p>

                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  Great work{user?.name ? `, ${user.name.split(" ")[0]}` : ""}.
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-indigo-100 sm:text-base">
                  {report?.summary ||
                    "Your interview has been completed. Review the detailed feedback below to improve your next performance."}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-xs font-semibold text-indigo-200">
                      Questions answered
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-white">
                      {questions.length}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm">
                    <p className="text-xs font-semibold text-indigo-200">
                      Average answer score
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-white">
                      {averageQuestionScore}
                      <span className="ml-1 text-sm text-indigo-200">/100</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <section className="mb-7 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <motion.article
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="print-break-avoid overflow-hidden rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50/90 via-white to-teal-50/70 p-5 shadow-sm sm:p-7"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-sm">
                  <FiTrendingUp className="text-2xl" />
                </div>

                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                    Strengths
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Skills you demonstrated confidently.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {strengths.length ? (
                  strengths.map((strength, index) => (
                    <div
                      key={`${strength}-${index}`}
                      className="flex gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-3.5"
                    >
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                        <FiCheck className="text-sm" />
                      </div>

                      <p className="text-sm leading-6 text-slate-700">
                        {strength}
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyState text="No strengths were generated for this interview." />
                )}
              </div>
            </motion.article>

            <motion.article
              initial={{ opacity: 0, x: 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45 }}
              className="print-break-avoid overflow-hidden rounded-3xl border border-rose-200 bg-gradient-to-br from-rose-50/90 via-white to-pink-50/70 p-5 shadow-sm sm:p-7"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 shadow-sm">
                  <FiTarget className="text-2xl" />
                </div>

                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                    Areas to Improve
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Focus areas for your next interview.
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {weaknesses.length ? (
                  weaknesses.map((weakness, index) => (
                    <div
                      key={`${weakness}-${index}`}
                      className="flex gap-3 rounded-2xl border border-rose-100 bg-white/80 p-3.5"
                    >
                      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-100 text-xs font-extrabold text-rose-700">
                        !
                      </div>

                      <p className="text-sm leading-6 text-slate-700">
                        {weakness}
                      </p>
                    </div>
                  ))
                ) : (
                  <EmptyState text="No improvement areas were generated for this interview." />
                )}
              </div>
            </motion.article>
          </section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="print-break-avoid mb-7 overflow-hidden rounded-3xl border border-indigo-100 bg-white p-5 shadow-sm sm:mb-9 sm:p-7"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-indigo-700 shadow-sm">
                  <FiZap className="text-2xl" />
                </div>

                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                    Recommended Next Steps
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Turn your feedback into consistent progress.
                  </p>
                </div>
              </div>

              <span className="w-fit rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
                {recommendations.length} action items
              </span>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {recommendations.length ? (
                recommendations.map((recommendation, index) => (
                  <div
                    key={`${recommendation}-${index}`}
                    className="flex gap-3 rounded-2xl border border-indigo-100 bg-indigo-50/50 p-4"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-extrabold text-white shadow-sm">
                      {index + 1}
                    </span>

                    <p className="pt-0.5 text-sm leading-6 text-slate-700">
                      {recommendation}
                    </p>
                  </div>
                ))
              ) : (
                <EmptyState text="No recommendations were generated for this interview." />
              )}
            </div>
          </motion.section>

          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="pb-4"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                  <FiBarChart2 />
                  Detailed feedback
                </div>

                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Question-Wise Analysis
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Review every answer, the score, and feedback from the AI
                  interviewer.
                </p>
              </div>

              <span className="w-fit rounded-full bg-white px-3 py-2 text-xs font-bold text-slate-500 shadow-sm">
                {questions.length} questions reviewed
              </span>
            </div>

            <div className="space-y-4">
              {questions.length ? (
                questions.map((question, index) => {
                  const feedback = question?.feedback || {};
                  const isExpanded = expandedQuestion === index;
                  const questionScore = Number(feedback.score) || 0;
                  const questionTheme = getScoreTheme(questionScore);

                  const metrics = [
                    { label: "Score", value: feedback.score ?? 0 },
                    { label: "Clarity", value: feedback.clarity ?? 0 },
                    { label: "Relevance", value: feedback.relevance ?? 0 },
                    {
                      label: "Communication",
                      value: feedback.communication ?? 0,
                    },
                  ];

                  return (
                    <motion.article
                      key={`${question.question}-${index}`}
                      layout
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.1 }}
                      transition={{ duration: 0.35 }}
                      className="print-break-avoid overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedQuestion(isExpanded ? null : index)
                        }
                        className="flex w-full items-start justify-between gap-4 p-5 text-left transition hover:bg-slate-50/80 sm:p-6"
                      >
                        <div className="flex min-w-0 gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-extrabold text-indigo-700">
                            {index + 1}
                          </span>

                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                                Question {index + 1}
                              </span>

                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold capitalize text-slate-500">
                                {question?.difficulty || "general"}
                              </span>
                            </div>

                            <h3 className="mt-2 text-sm font-bold leading-6 text-slate-800 sm:text-base">
                              {question?.question || "Question unavailable"}
                            </h3>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-3">
                          <span
                            className={`hidden rounded-full border px-3 py-1.5 text-xs font-extrabold sm:inline-flex ${questionTheme.soft}`}
                          >
                            {questionScore}/100
                          </span>

                          <span className="question-toggle-icon text-lg text-slate-400">
                            {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                          </span>
                        </div>
                      </button>

                      {/* Always rendered: hidden on screen when collapsed, visible in PDF */}
                      <motion.div
                        initial={false}
                        animate={{
                          height: isExpanded ? "auto" : 0,
                          opacity: isExpanded ? 1 : 0,
                        }}
                        transition={{ duration: 0.28, ease: "easeOut" }}
                        className="question-details overflow-hidden"
                      >
                        <div className="border-t border-slate-100 bg-slate-50/50 p-5 sm:p-6">
                          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_300px]">
                            <div className="space-y-4">
                              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                  <FiMessageSquare className="text-indigo-500" />
                                  Your answer
                                </div>

                                <p className="mt-3 text-sm leading-7 text-slate-700">
                                  {question?.userAnswer ||
                                    "No answer submitted."}
                                </p>
                              </div>

                              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
                                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
                                  <GiArtificialHive className="text-base" />
                                  AI feedback
                                </div>

                                <p className="mt-3 text-sm leading-7 text-slate-700">
                                  {feedback.feedback ||
                                    "No feedback available for this answer."}
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 lg:grid-cols-1">
                              {metrics.map((metric) => (
                                <div
                                  key={metric.label}
                                  className="rounded-2xl border border-slate-200 bg-white p-4"
                                >
                                  <p className="text-xs font-semibold text-slate-500">
                                    {metric.label}
                                  </p>

                                  <p className="mt-2 text-2xl font-extrabold text-slate-800">
                                    {metric.value}
                                    <span className="ml-1 text-xs font-bold text-slate-400">
                                      /100
                                    </span>
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>

                          {feedback.improvements?.length > 0 && (
                            <div className="mt-4 rounded-2xl border border-amber-100 bg-amber-50/70 p-4">
                              <h4 className="text-sm font-extrabold text-amber-800">
                                Suggested Improvements
                              </h4>

                              <div className="mt-3 flex flex-wrap gap-2">
                                {feedback.improvements.map(
                                  (improvement, improvementIndex) => (
                                    <span
                                      key={`${improvement}-${improvementIndex}`}
                                      className="rounded-xl border border-amber-200 bg-white/80 px-3 py-2 text-xs font-semibold leading-5 text-amber-800"
                                    >
                                      {improvement}
                                    </span>
                                  ),
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    </motion.article>
                  );
                })
              ) : (
                <EmptyState text="No question-wise report data is available." />
              )}
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default Step3Report;
