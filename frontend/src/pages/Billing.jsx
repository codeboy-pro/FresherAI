import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheckCircle,
  FiInfo,
  FiMenu,
  FiShield,
  FiX,
  FiZap,
} from "react-icons/fi";
import { GiArtificialHive, GiTwoCoins } from "react-icons/gi";

import api from "../utils/axios";
import PricingCard from "../components/PricingCard";

const plans = [
  {
    title: "Free",
    price: "Free",
    coins: 150,
    button: "Claimed Coins",
    popular: false,
    disabled: true,
    features: [
      "150 Interview Coins",
      "Access Resume Builder",
      "Access Resume Scorer",
      "Access Roadmap Generator",
    ],
  },
  {
    title: "Starter",
    price: "199",
    coins: 300,
    button: "Buy Now",
    popular: true,
    disabled: false,
    features: [
      "300 Interview Coins",
      "Use coins for Resume Scorer",
      "Use coins for Roadmaps",
      "Practice AI Interviews",
    ],
  },
];

const Billing = ({ user, setUser }) => {
  const [showMenu, setShowMenu] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  const navigate = useNavigate();

  const handlePayment = async (selectedPlan) => {
    if (selectedPlan.disabled || paymentLoading) return;

    setPaymentLoading(true);
    setPaymentError("");

    try {
      if (!window.Razorpay) {
        throw new Error(
          "Razorpay checkout did not load. Refresh the page and try again.",
        );
      }

      const result = await api.post("/api/billing/create", {
        planId: selectedPlan.title.toLowerCase(),
      });

      const order = result.data?.order;

      if (!order?.id || !order?.currency || order?.amount == null) {
        throw new Error("The payment order could not be created.");
      }

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "FresherAI",
        description: `${selectedPlan.title} - ${selectedPlan.coins} Interview Coins`,
        order_id: order.id,

        handler: async function (response) {
          setPaymentLoading(true);
          setPaymentError("");

          try {
            await api.post("/api/billing/verify", response);

            const coinResponse = await api.post("/api/auth/add-coins", {
              coins: selectedPlan.coins,
            });

            setUser((previous) =>
              previous
                ? {
                    ...previous,
                    interviewCoin: coinResponse.data.interviewCoin,
                  }
                : previous,
            );

            alert("Payment Successful 🎉");
            navigate("/dashboard");
          } catch (error) {
            console.error("Payment verification failed:", error);

            setPaymentError(
              error?.response?.data?.message ||
                "Payment verification failed. Please contact support if you were charged.",
            );
          } finally {
            setPaymentLoading(false);
          }
        },

        modal: {
          ondismiss: function () {
            setPaymentLoading(false);
          },
        },

        theme: {
          color: "#4f46e5",
        },
      };

      const razorpay = new window.Razorpay(options);

    razorpay.on("payment.failed", function (response) {
      const error = response?.error || {};

      console.error("Razorpay payment failure:", {
        code: error.code,
        description: error.description,
        source: error.source,
        step: error.step,
        reason: error.reason,
      });

      setPaymentLoading(false);
      setPaymentError(
        error.description ||
          "Payment could not be completed. Please try again.",
      );
    });

      razorpay.open();
    } catch (error) {
      console.error("Failed to start payment:", error);

      const serverError = error.response?.data;
      const message = [serverError?.message, serverError?.detail]
        .filter(Boolean)
        .join(" ");

      setPaymentError(
        message ||
          error.message ||
          "Unable to start payment. Please try again.",
      );

      setPaymentLoading(false);
    }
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
        <div className="relative mx-auto flex max-w-7xl items-center justify-between gap-3">
          <motion.button
            type="button"
            onClick={() => navigate("/dashboard")}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Go to dashboard"
            className="flex min-w-0 items-center gap-2 text-left sm:gap-3"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 sm:h-11 sm:w-11 sm:rounded-2xl">
              <GiArtificialHive className="text-xl sm:text-2xl" />
            </span>

            <span className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Fresher<span className="text-indigo-600">AI</span>
            </span>
          </motion.button>

          <div className="hidden items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/70 px-4 py-2 sm:flex">
            <GiTwoCoins className="text-indigo-600" />
            <span className="text-sm font-semibold text-indigo-700">
              Interview Coins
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
              onClick={() => setShowMenu((previous) => !previous)}
              whileTap={{ scale: 0.94 }}
              aria-label={
                showMenu ? "Close coin information" : "Open coin information"
              }
              aria-expanded={showMenu}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-100 bg-white text-indigo-600 shadow-sm transition hover:bg-indigo-50"
            >
              {showMenu ? (
                <FiX className="text-lg" />
              ) : (
                <FiMenu className="text-lg" />
              )}
            </motion.button>
          </div>

          {/* Coins information menu */}
          <AnimatePresence>
            {showMenu && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowMenu(false)}
                  className="fixed inset-0 z-40 bg-slate-900/15"
                />

                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-[calc(100%+12px)] z-50 w-[300px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-indigo-100 bg-white p-4 shadow-2xl shadow-indigo-200/40 sm:p-5"
                >
                  <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-xl text-indigo-600">
                      <GiTwoCoins />
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-400">
                        Available Coins
                      </p>

                      <h3 className="mt-0.5 text-xl font-extrabold text-slate-900">
                        {user?.interviewCoin ?? 0}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    {[
                      { title: "Resume Builder", coin: "-10" },
                      { title: "Resume Scorer", coin: "-10" },
                      { title: "Roadmap Generator", coin: "-20" },
                      { title: "AI Interview", coin: "-50" },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-2.5"
                      >
                        <span className="text-xs font-semibold text-slate-600">
                          {item.title}
                        </span>

                        <span className="shrink-0 text-xs font-extrabold text-rose-500">
                          {item.coin}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2 rounded-xl border border-indigo-100 bg-indigo-50/70 p-3">
                    <FiInfo className="mt-0.5 shrink-0 text-indigo-500" />

                    <p className="text-xs leading-5 text-indigo-700/80">
                      Use Interview Coins across FresherAI features and add more
                      whenever you need them.
                    </p>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Main */}
      <main className="relative px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:px-10">
        <div className="pointer-events-none absolute -left-40 top-5 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -right-40 top-64 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-sky-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-5xl">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mx-auto max-w-2xl text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-indigo-600 shadow-sm"
            >
              <GiTwoCoins className="text-base" />
              FresherAI Interview Coins
            </motion.div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              Invest in your
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                interview preparation.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Use Interview Coins for resume scoring, resume building, AI
              interviews, and personalized roadmaps.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold text-indigo-700 shadow-sm sm:text-sm">
              <GiTwoCoins className="text-base" />
              Your balance: {user?.interviewCoin ?? 0} coins
            </div>
          </motion.div>

          {/* Payment error */}
          <AnimatePresence>
            {paymentError && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                role="alert"
                className="mx-auto mt-7 flex max-w-3xl items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm leading-6 text-rose-700"
              >
                <FiInfo className="mt-1 shrink-0" />

                <p className="min-w-0 flex-1 break-words">{paymentError}</p>

                <button
                  type="button"
                  onClick={() => setPaymentError("")}
                  aria-label="Dismiss error"
                  className="shrink-0 text-rose-400 transition hover:text-rose-700"
                >
                  <FiX />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pricing cards */}
          <section
            aria-label="Interview coin plans"
            className="mx-auto mt-9 grid max-w-3xl items-stretch gap-5 sm:mt-12 md:grid-cols-2 md:gap-6"
          >
            {plans.map((plan, index) => (
              <PricingCard
                key={plan.title}
                {...plan}
                index={index}
                loading={paymentLoading && !plan.disabled}
                onBuy={() => handlePayment(plan)}
              />
            ))}
          </section>

          {/* Supporting information */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mt-8 max-w-3xl rounded-2xl border border-indigo-100 bg-white/80 p-5 shadow-sm backdrop-blur-sm sm:mt-10 sm:p-6"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <FiZap className="text-xl" />
              </div>

              <div>
                <h2 className="text-base font-extrabold text-slate-800">
                  Prepare at your own pace
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Choose a coin pack and use your balance on the FresherAI
                  features that support your preparation.
                </p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-2">
                    <FiShield className="text-indigo-500" />
                    Razorpay checkout
                  </span>

                  <span className="flex items-center gap-2">
                    <FiCheckCircle className="text-emerald-500" />
                    One-time coin packs
                  </span>
                </div>
              </div>
            </div>
          </motion.section>
        </div>
      </main>
    </div>
  );
};

export default Billing;
