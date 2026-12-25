import React from 'react'
import {AnimatePresence, motion} from 'framer-motion'
import { useNavigate } from 'react-router-dom';
import {  GiArtificialHive } from 'react-icons/gi';
import { BsRocketTakeoff } from "react-icons/bs";
import { FiCheck, FiChevronDown, FiClock, FiFileText, FiSend, FiZap } from 'react-icons/fi';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useCoins as deductCoins } from '../apis/user.api.js';
import api from '../utils/axios';
import { useEffect } from 'react';
const PACKAGE_OPTIONS = ["10 LPA", "15 LPA", "20 LPA", "30 LPA", "40 LPA"];
const Roadmap = ({user,setUser}) => {

const navigate = useNavigate();
const [historyOpen, setHistoryOpen] = useState(false);
const [roadmap, setRoadmap] = useState(null);
const [role, setRole] = useState("");
const [targetPackage, setTargetPackage] = useState(PACKAGE_OPTIONS[2]); // default "20 LPA"
const [packageOpen, setPackageOpen] = useState(false);
const [useResume, setUseResume] = useState(false);
const [loading, setLoading] = useState(false);
const [historyLoading, setHistoryLoading] = useState(false);
const [history, setHistory] = useState([]);
const [error, setError] = useState("");
const {resume} = useSelector((state) => state.resume);
async function getAllRoadmaps() {
  setHistoryLoading(true);
  try {
    const response = await api.get("/api/roadmap/all");
    console.log(response.data);
    setHistory(response.data.data);
    setHistoryLoading(false);
  } catch (error) {
    console.log(error);
    setHistoryLoading(false);
  }
}
    useEffect(() => {
      getAllRoadmaps();
    }, []);
  const handleGenerate = async () => {
    if (!role.trim() || loading) return;
    setLoading(true);
    setError("");
     try {
          try {
            const coinResponse = await deductCoins({
              coins: 10,
              action: "roadmap-builder",
            });
    
            
              setUser((prev) => ({
                ...prev,
                interviewCoin: coinResponse?.interviewCoin,
              }));
            
          } catch (error) {
            setLoading(false);
            alert("Failed to use coins. ");
            return;
          }

      const response = await api.post("/api/roadmap/generate", {
        role: role.trim(),
        targetPackage,
        useResume,
        resume,
      });
      setRoadmap(response.data.data);
      
    
    } catch (error) {
      console.error("Failed to generate roadmap:", error);
      setError(
        error.response?.data?.message ||
          "Something went wrong while generating your roadmap. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };





  return (
    <div>
      <motion.nav
        id="navi"
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="sticky top-0 z-40 flex w-full items-center justify-between gap-2 border-b border-slate-200/70 bg-white/90 px-3 py-3 backdrop-blur-xl sm:px-6 sm:py-4 lg:px-16"
      >
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigate("/dashboard")}
          className="flex min-w-0 cursor-pointer items-center gap-2 sm:gap-3"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200/70 sm:h-11 sm:w-11 sm:rounded-2xl">
            <GiArtificialHive className="text-xl sm:text-2xl" />
          </div>

          <span className="truncate text-lg font-extrabold tracking-tight text-slate-900 sm:text-2xl">
            Fresher<span className="text-indigo-600">AI</span>
          </span>
        </motion.div>
        <button
            onClick={() => setHistoryOpen(!historyOpen)}
          className="flex h-8 items-center justify-center gap-1  rounded-lg border border-black/15 text-black/60 transition px-2 hover:border-[#0A0A0A] hover:text-[#0A0A0A] text-[10px]"
        >
          <FiClock />
          <span className="hidden sm:inline">History</span>
        </button>
      </motion.nav>

      <main className="flex-1 overflow-y-auto pb-28 sm:pb-32 pt-16 sm:pt-20">
        <div className="max-w-3xl mx-auto px-3 sm:px-4 pt-5 sm:pt-6">
          <AnimatePresence mode="wait">
            {!roadmap ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col items-center justify-center min-h-[60vh] text-center px-2 sm:px-4"
              >
                <div className="text-4xl sm:text-5xl mb-4 sm:mb-5">
                  <BsRocketTakeoff className="text-gray-700" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-[#0A0A0A] mb-2">
                  AI Roadmap Generator
                </h3>

                <p className="text-black/45 text-sm max-w-xs sm:max-w-md mb-1">
                  {" "}
                  Generate a personalised roadmap for your dream job.
                </p>

                <p className="text-black/35 text-xs sm:text-sm max-w-xs sm:max-w-md">
                  Choose a role and let AI build a complete learning path.
                </p>

                {error && (
                  <p className="mt-4 text-xs text-red-500 max-w-xs sm:max-w-md">
                    {error}
                  </p>
                )}

                <div className="mt-6 sm:mt-8 grid grid-cols-3 gap-2 sm:gap-3 w-full max-w-xs sm:max-w-sm">
                  {["Frontend Dev", "Backend Eng", "ML Engineer"].map((r) => (
                    <motion.button
                      key={r}
                      onClick={() => setRole(r)}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="relative overflow-hidden text-xs py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl bg-[#000000]/90 backdrop-blur-2xl border border-white/10 text-white/55 hover:text-white hover:border-white/25 shadow-[0_4px_14px_rgba(0,0,0,0.18)] transition-all"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent pointer-events-none" />
                      <span className="relative">{r}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <></>
            )}
          </AnimatePresence>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 z-30 pb-3 sm:pb-4 pt-3 px-3 sm:px-4 bg-gradient-to-t from-white via-white/95 to-transparent">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative overflow-visible flex items-center gap-1.5 sm:gap-2 p-1.5 sm:p-2 rounded-xl sm:rounded-2xl bg-[#000000]/90 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
          >
            <input
              type="text"
              placeholder="Backend Developer"
              onChange={(e) => setRole(e.target.value)}
              value={role}
              className="relative flex-1 min-w-0 bg-transparent text-xs sm:text-sm text-white placeholder-white/30 outline-none px-2 py-1.5"
            />

            <div className="relative">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setPackageOpen(!packageOpen)}
                className="relative flex items-center gap-1 text-xs px-2.5 py-2 rounded-xl border border-white/10 text-white/60 hover:text-white/90 hover:border-white/20 transition-all whitespace-nowrap bg-white/5"
              >
                {targetPackage}
                <FiChevronDown
                  size={11}
                  className={`transition-transform ${packageOpen ? "rotate-180" : ""}`}
                />
              </motion.button>

              <AnimatePresence>
                {packageOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full mb-4 right-0 w-28 rounded-xl overflow-hidden border border-white/10 bg-[#0A0A0A] shadow-[0_8px_24px_rgba(0,0,0,0.35)] z-10 "
                  >
                    {PACKAGE_OPTIONS.map((pkg) => (
                      <button
                        key={pkg}
                        onClick={() => {
                          setTargetPackage(pkg);
                          setPackageOpen(false);
                        }}
                        className={`w-full text-left text-xs px-3 py-2 transition-colors ${
                          pkg === targetPackage
                            ? "bg-white/10 text-white"
                            : "text-white/55 hover:bg-white/5 hover:text-white/90"
                        }`}
                      >
                        {pkg}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => setUseResume(!useResume)}
              className={`flex items-center text-xs gap-1 px-2 py-2 rounded-xl ${
                useResume
                  ? "bg-emerald-500/10 text-emerald-400"
                  : "bg-white/5 text-white/60"
              }`}
            >
              {useResume ? (
                <>
                  <FiCheck size={12} />
                  Added
                </>
              ) : (
                <>
                  <FiFileText size={12} />
                  Resume
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              disabled={loading || !role.trim()}
              onClick={handleGenerate}
              className="relative flex items-center gap-1.5 text-xs px-3 sm:px-4 py-2 rounded-xl font-semibold text-[#0A0A0A] bg-white hover:bg-white/90 shadow-[0_2px_10px_rgba(255,255,255,0.12)] transition-all disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
            >
              {loading ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 1,
                      ease: "linear",
                    }}
                    className="inline-block"
                  >
                    <FiZap size={12} />
                  </motion.span>
                  <span className="hidden sm:inline">Generating…</span>
                </>
              ) : (
                <>
                  <FiSend size={12} />
                  <span className="hidden sm:inline">Generate</span>
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>

      
      <AnimatePresence>


      </AnimatePresence>
    </div>
  );
}

export default Roadmap