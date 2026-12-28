

import { motion } from "motion/react";
import {
  FiCheckCircle,
  FiClock,
  FiMap,
  FiPlus,
  FiTarget,
} from "react-icons/fi";

import ModuleCard from "./ModuleCard";

const RoadmapResult = ({ roadmap, onClear }) => {
  const modules = Array.isArray(roadmap?.modules) ? roadmap.modules : [];

  const overviewItems = [
    {
      icon: FiTarget,
      label: "Level",
      value: roadmap?.level || "Not specified",
    },
    {
      icon: FiClock,
      label: "Duration",
      value: roadmap?.duration || "Not specified",
    },
    {
      icon: FiCheckCircle,
      label: "Modules",
      value: `${modules.length} ${modules.length === 1 ? "topic" : "topics"}`,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
    >
      <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
            <FiMap />
            Your Learning Path
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Your Roadmap
          </h1>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Explore each module and take your next step with confidence.
          </p>
        </div>

        <motion.button
          type="button"
          onClick={onClear}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-3 text-sm font-bold text-indigo-600 shadow-sm transition hover:bg-indigo-50 hover:shadow-md"
        >
          <FiPlus />
          New Roadmap
        </motion.button>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-violet-900 p-6 shadow-2xl shadow-indigo-200/60 sm:p-8"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full border border-white/10" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-56 w-56 rounded-full bg-violet-500/20 blur-3xl" />

        <div className="relative">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-200">
            Personalized Roadmap
          </p>

          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {roadmap?.title || "Your Learning Roadmap"}
          </h2>

          <p className="mt-3 text-sm text-indigo-100">
            Target package:{" "}
            <span className="font-bold text-white">
              {roadmap?.targetPackage || "Not specified"}
            </span>
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            {overviewItems.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-200">
                  <Icon />
                  {label}
                </div>

                <p className="mt-2 text-sm font-extrabold text-white sm:text-base">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <section className="mt-9">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-indigo-500">
              Your Learning Journey
            </p>

            <h2 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Learning Modules
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Open a module to view its details and available resources.
            </p>
          </div>

          <span className="w-fit rounded-full border border-indigo-100 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 shadow-sm">
            {modules.length} {modules.length === 1 ? "module" : "modules"}
          </span>
        </div>

        {modules.length > 0 ? (
          <div className="space-y-3">
            {modules.map((module, index) => (
              <ModuleCard
                key={`${module.title}-${index}`}
                mod={module}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-indigo-200 bg-white p-6 text-center text-sm text-slate-500">
            No learning modules are available for this roadmap.
          </div>
        )}
      </section>
    </motion.div>
  );
};

export default RoadmapResult;