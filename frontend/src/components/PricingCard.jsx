import { motion } from "motion/react";
import { FiArrowRight, FiCheck, FiStar } from "react-icons/fi";
import { GiTwoCoins } from "react-icons/gi";

const PricingCard = ({
  title,
  price,
  coins,
  button,
  features = [],
  popular = false,
  disabled = false,
  loading = false,
  index = 0,
  onBuy,
}) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: 0.15 + index * 0.1,
        ease: "easeOut",
      }}
      whileHover={{ y: -5 }}
      className={`relative flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border bg-white p-6 transition-shadow duration-300 sm:p-7 ${
        popular
          ? "border-indigo-300 shadow-xl shadow-indigo-200/50 hover:shadow-2xl hover:shadow-indigo-200/60"
          : "border-slate-200/80 shadow-sm hover:shadow-xl hover:shadow-indigo-100/50"
      }`}
    >
      {popular && (
        <>
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-100/80 blur-3xl" />
        </>
      )}

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-indigo-500">
            Coin Pack
          </p>

          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-slate-900">
            {title}
          </h2>
        </div>

        {popular && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 ring-1 ring-indigo-100">
            <FiStar />
            Popular
          </span>
        )}
      </div>

      <div className="relative mt-6 flex flex-wrap items-end gap-2">
        <span className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {price === "Free" ? "Free" : `₹${price}`}
        </span>

        {price !== "Free" && (
          <span className="pb-1 text-sm font-semibold text-slate-400">
            one-time
          </span>
        )}
      </div>

      <div
        className={`relative mt-6 flex items-center gap-3 rounded-2xl border p-4 ${
          popular
            ? "border-indigo-100 bg-gradient-to-r from-indigo-50 to-violet-50"
            : "border-slate-100 bg-slate-50"
        }`}
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl text-indigo-600 shadow-sm">
          <GiTwoCoins />
        </span>

        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Included
          </p>

          <p className="mt-0.5 text-sm font-extrabold text-slate-800">
            {coins} Interview Coins
          </p>
        </div>
      </div>

      <div className="relative mt-6 flex-1">
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
          What&apos;s included
        </p>

        <div className="mt-4 space-y-3">
          {features.map((feature, featureIndex) => (
            <div
              key={`${feature}-${featureIndex}`}
              className="flex items-start gap-3"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <FiCheck className="text-xs" />
              </span>

              <span className="text-sm leading-5 text-slate-600">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      <motion.button
        type="button"
        disabled={disabled || loading}
        onClick={onBuy}
        whileHover={!disabled && !loading ? { y: -2 } : {}}
        whileTap={!disabled && !loading ? { scale: 0.97 } : {}}
        className={`relative mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${
          disabled
            ? "cursor-not-allowed border border-slate-200 bg-slate-100 text-slate-400"
            : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 hover:shadow-xl hover:shadow-indigo-300/70 disabled:cursor-wait disabled:opacity-70"
        }`}
      >
        {loading ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Opening checkout...
          </>
        ) : (
          <>
            {button}
            {!disabled && <FiArrowRight />}
          </>
        )}
      </motion.button>
    </motion.article>
  );
};

export default PricingCard;
