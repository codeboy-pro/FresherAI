// import React from "react";
// import { motion } from "motion/react";
// import {
//   PolarAngleAxis,
//   PolarGrid,
//   Radar,
//   RadarChart,
//   ResponsiveContainer,
//   Tooltip,
// } from "recharts";

// function CustomTooltip({ active, payload }) {
//   if (active && payload?.length) {
//     return (
//       <div className="bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/10 rounded-lg px-2.5 py-1.5 text-[11px] text-white shadow-2xl">
//         <p className="text-white/40 mb-0.5">{payload[0]?.payload?.skill}</p>
//         <p className="font-bold text-white">{payload[0]?.value}%</p>
//       </div>
//     );
//   }
// }
// function RadarCard({ title, data, color, index }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 24 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.45, delay: 0.2 + index * 0.1 }}
//       whileHover={{ y: -4 }}
//       className="relative overflow-hidden bg-[#000000]/90 backdrop-blur-2xl border border-white/10 rounded-xl p-3 md:p-4
//                  flex flex-col shadow-[0_8px_32px_rgba(0,0,0,0.18)] hover:border-white/20 hover:shadow-[0_12px_40px_rgba(0,0,0,0.28)] transition-all"
//     >
//       <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none" />

//       <div className="relative">
//         <ResponsiveContainer width="100%" height={180}>
//           <RadarChart data={data} cx="50%" cy="50%" outerRadius="68%">
//             <PolarGrid stroke="rgba(255,255,255,0.08)" gridType="circle" />
//             <PolarAngleAxis
//               dataKey="skill"
//               tick={{
//                 fill: "rgba(255,255,255,0.35)",
//                 fontSize: 9,
//                 fontWeight: 500,
//               }}
//             />
//             <Radar
//               name={title}
//               dataKey="score"
//               stroke={color}
//               fill={color}
//               fillOpacity={0.15}
//               strokeWidth={2}
//               dot={{ r: 2.5, fill: color, strokeWidth: 0 }}
//             />
//             <Tooltip content={<CustomTooltip />} />
//           </RadarChart>
//         </ResponsiveContainer>
//         <p className="text-white font-semibold text-xs text-center mt-2">
//           {title}
//         </p>
//       </div>
//     </motion.div>
//   );
// }

// function InterviewGraph({ technicalData, hrData, technicalCount, hrCount }) {
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
//       <RadarCard
//         title={`Technical Interviews (${technicalCount})`}
//         data={technicalData}
//         color="rgba(255,255,255,0.85)"
//         index={0}
//       />
//       <RadarCard
//         title={`HR Interviews (${hrCount})`}
//         data={hrData}
//         color="rgba(180,180,180,0.85)"
//         index={1}
//       />
//     </div>
//   );
// }

// export default InterviewGraph;

import { motion } from "framer-motion";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { FiBarChart2, FiMic } from "react-icons/fi";

const emptyGraphData = [
  { skill: "Correctness", score: 0 },
  { skill: "Clarity", score: 0 },
  { skill: "Relevance", score: 0 },
  { skill: "Detail", score: 0 },
  { skill: "Efficiency", score: 0 },
  { skill: "Communication", score: 0 },
  { skill: "Problem Solving", score: 0 },
  { skill: "Creativity", score: 0 },
];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-xl border border-indigo-100 bg-white/95 px-3 py-2 text-xs shadow-xl shadow-indigo-100/70 backdrop-blur-xl">
      <p className="font-semibold text-slate-500">
        {payload[0]?.payload?.skill}
      </p>
      <p className="mt-1 text-sm font-extrabold text-indigo-600">
        {payload[0]?.value || 0}
        <span className="ml-1 text-xs text-slate-400">/100</span>
      </p>
    </div>
  );
};

const RadarCard = ({ title, data, count, color, icon: Icon, index }) => {
  const safeData = Array.isArray(data) && data.length ? data : emptyGraphData;

  const hasData = Number(count) > 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.12 + index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{ y: -5 }}
      className="group relative min-h-[390px] overflow-hidden rounded-3xl border border-indigo-100 bg-white p-5 shadow-[0_10px_30px_rgba(99,102,241,0.08)] transition-shadow duration-300 hover:shadow-[0_18px_38px_rgba(99,102,241,0.15)] sm:p-7"
    >
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-100/60 opacity-60 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 shadow-sm">
            <Icon className="text-xl" />
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-indigo-500">
              Performance
            </p>
            <h3 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900">
              {title}
            </h3>
          </div>
        </div>

        <span className="rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700">
          {count} completed
        </span>
      </div>

      <div className="relative mt-5 h-[270px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={safeData} cx="50%" cy="50%" outerRadius="66%">
            <PolarGrid stroke="#dbe4ff" gridType="circle" />

            <PolarAngleAxis
              dataKey="skill"
              tick={{
                fill: "#64748b",
                fontSize: 11,
                fontWeight: 600,
              }}
            />

            <Radar
              name={title}
              dataKey="score"
              stroke={color}
              fill={color}
              fillOpacity={0.16}
              strokeWidth={2.5}
              dot={{
                r: 3.5,
                fill: color,
                stroke: "#ffffff",
                strokeWidth: 1.5,
              }}
            />

            <Tooltip content={<CustomTooltip />} />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      {!hasData && (
        <div className="absolute inset-x-0 bottom-6 mx-auto w-fit rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-500 shadow-sm">
          Complete an interview to see analytics.
        </div>
      )}
    </motion.article>
  );
};

const InterviewGraph = ({
  technicalData,
  hrData,
  technicalCount = 0,
  hrCount = 0,
}) => {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
      <RadarCard
        title="Technical Interviews"
        data={technicalData}
        count={technicalCount}
        color="#4f46e5"
        icon={FiBarChart2}
        index={0}
      />

      <RadarCard
        title="HR Interviews"
        data={hrData}
        count={hrCount}
        color="#7c3aed"
        icon={FiMic}
        index={1}
      />
    </div>
  );
};

export default InterviewGraph;