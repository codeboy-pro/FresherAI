// import React from 'react'
// import { motion } from "framer-motion";
// const Statbox = ({label,value,sub,subHighlight,index=0}) => {
//   return (
//    <motion.div className=''>
//       <div/>
// <p>
//         {label}
// </p>
// <p>
//   {value}
// </p>

// {sub  && (
//   <div>
//     {subHighlight &&(
//       <div>
//         {subHighlight}
//       </div>
//     )}
//     <span>{sub}</span>
//   </div>
// )}
//    </motion.div>
//   )
// }

// export default Statbox

import { motion } from "framer-motion";
import { FiBarChart2 } from "react-icons/fi";

const toneStyles = {
  indigo: {
    icon: "bg-indigo-50 text-indigo-600",
    accent: "from-indigo-500 to-violet-500",
    glow: "bg-indigo-100/70",
  },
  violet: {
    icon: "bg-violet-50 text-violet-600",
    accent: "from-violet-500 to-fuchsia-500",
    glow: "bg-violet-100/70",
  },
  amber: {
    icon: "bg-amber-50 text-amber-500",
    accent: "from-amber-400 to-orange-500",
    glow: "bg-amber-100/70",
  },
  sky: {
    icon: "bg-sky-50 text-sky-600",
    accent: "from-sky-500 to-indigo-500",
    glow: "bg-sky-100/70",
  },
};

const Statbox = ({
  label,
  value,
  sub,
  subHighlight,
  icon: Icon = FiBarChart2,
  tone = "indigo",
  index = 0,
  loading = false,
}) => {
  const style = toneStyles[tone] || toneStyles.indigo;

  if (loading) {
    return (
      <div className="h-[190px] animate-pulse rounded-3xl border border-indigo-100 bg-white" />
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: 0.08 + index * 0.08,
        ease: "easeOut",
      }}
      whileHover={{ y: -5 }}
      className="group relative min-h-[190px] overflow-hidden rounded-3xl border border-indigo-100/80 bg-white p-5 shadow-[0_10px_28px_rgba(99,102,241,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_38px_rgba(99,102,241,0.16)] sm:p-6"
    >
      <div
        className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${style.accent}`}
      />

      <div
        className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${style.glow} opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
            {label}
          </p>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.25 + index * 0.08 }}
            className="mt-3 text-4xl font-extrabold tracking-tight text-slate-900"
          >
            {value}
          </motion.p>
        </div>

        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${style.icon} shadow-sm`}
        >
          <Icon className="text-2xl" />
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center gap-2 text-sm">
        {subHighlight && (
          <span className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600">
            {subHighlight}
          </span>
        )}

        {sub && (
          <span className="text-xs font-medium text-slate-500">{sub}</span>
        )}
      </div>
    </motion.article>
  );
};

export default Statbox;