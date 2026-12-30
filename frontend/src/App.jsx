import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import { useEffect, useState } from "react";

import Scorer from "./pages/Scorer.jsx";
import { getresume } from "./apis/resume.api.js";
import { useDispatch } from "react-redux";
import { setResume } from "./redux/resumeSlice.js";
import { getCurrentUser } from "./apis/user.api.js";
import ResumeBuilder from "./pages/ResumeBuilder.jsx";
import InterviewStart from "./pages/InterviewStart.jsx";
import InterviewPage from "./pages/InterviewPage.jsx";
import InterviewReport from "./pages/InterviewReport.jsx";
import Roadmap from "./pages/Roadmap.jsx";
import Billing from "./pages/Billing.jsx";

const App = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  useEffect(() => {
    const getuser = async () => {
      try {
        const data = await getCurrentUser();
        setUser(data?.user || null);
      } finally {
        setLoading(false);
      }
    };
    getuser();
  }, []);

  useEffect(() => {
    let active = true;

    dispatch(setResume(null));

    if (user) {
      getresume().then((result) => {
        if (active) {
          dispatch(setResume(result?.data || null));
        }
      });
    }

    return () => {
      active = false;
    };
  }, [dispatch, user]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-[9999] bg-white">
        {/* Top Loading Bar */}
        <div className="absolute left-0 top-0 h-1 w-full overflow-hidden bg-indigo-100">
          <div className="h-full w-1/3 animate-loading-bar rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-600 shadow-md shadow-indigo-300" />
        </div>
      </div>
    );
  }

  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            user ? (
              <Navigate to="/dashboard" replace />
            ) : (
              <Home setUser={setUser} />
            )
          }
        />
        <Route
          path="/dashboard"
          element={
            user ? (
              <Dashboard user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/scorer"
          element={
            user ? (
              <Scorer user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/resume"
          element={
            user ? (
              <ResumeBuilder user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/interview"
          element={
            user ? (
              <InterviewStart user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/interview/:id"
          element={
            user ? (
              <InterviewPage user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/interview/:id/report"
          element={
            user ? (
              <InterviewReport user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/roadmap"
          element={
            user ? (
              <Roadmap user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />

        <Route
          path="/billing"
          element={
            user ? (
              <Billing user={user} setUser={setUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
      </Routes>
    </>
  );
};

export default App;
