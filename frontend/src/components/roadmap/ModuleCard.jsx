

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  FiBookOpen,
  FiChevronDown,
  FiClock,
  FiExternalLink,
  FiYoutube,
} from "react-icons/fi";

const difficultyStyles = {
  Easy: "border-emerald-200 bg-emerald-50 text-emerald-700",
  Medium: "border-amber-200 bg-amber-50 text-amber-700",
  Hard: "border-rose-200 bg-rose-50 text-rose-700",
};

const getSafeUrl = (value) => {
  if (!value || typeof value !== "string") return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
};

const ModuleCard = ({ mod, index }) => {
  const [open, setOpen] = useState(false);

  const youtubeUrl = getSafeUrl(mod?.youtube);
  const articleUrl = getSafeUrl(mod?.article);
  const difficultyStyle =
    difficultyStyles[mod?.difficulty] ||
    "border-slate-200 bg-slate-50 text-slate-600";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.06, 0.4),
        ease: "easeOut",
      }}
      className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-shadow duration-300 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-100/40"
    >
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 p-4 text-left transition hover:bg-indigo-50/30 sm:gap-4 sm:p-5"
      >
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-violet-100 text-sm font-extrabold text-indigo-700 ring-1 ring-indigo-100">
          {String(index + 1).padStart(2, "0")}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block text-sm font-extrabold leading-6 text-slate-800 sm:text-base">
            {mod?.title || "Learning module"}
          </span>

          <span className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <FiClock />
            {mod?.duration || "Duration not specified"}
          </span>
        </span>

        <span
          className={`hidden shrink-0 rounded-full border px-3 py-1.5 text-xs font-bold sm:inline-flex ${difficultyStyle}`}
        >
          {mod?.difficulty || "Not specified"}
        </span>

        <FiChevronDown
          className={`shrink-0 text-lg text-slate-400 transition-transform duration-300 ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <div className="border-t border-slate-100 bg-slate-50/50 px-4 pb-5 pt-4 sm:px-5">
              <span
                className={`inline-flex rounded-full border px-3 py-1.5 text-xs font-bold sm:hidden ${difficultyStyle}`}
              >
                {mod?.difficulty || "Not specified"}
              </span>

              <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-slate-600 sm:mt-0">
                {mod?.description || "No description is available."}
              </p>

              {(youtubeUrl || articleUrl) && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Learning Resources
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {youtubeUrl && (
                      <motion.a
                        href={youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-600 transition hover:bg-rose-100"
                      >
                        <FiYoutube className="text-base" />
                        Watch Tutorial
                        <FiExternalLink />
                      </motion.a>
                    )}

                    {articleUrl && (
                      <motion.a
                        href={articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2.5 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                      >
                        <FiBookOpen className="text-base" />
                        Read Article
                        <FiExternalLink />
                      </motion.a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

export default ModuleCard;