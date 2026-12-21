import graph from "../graph/graph.js";
import Interview from "../models/interview.model.js";
import redis from "../../../shared/redis/redis.js";
export const startInterview = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { type, role, useResume = false, resume = {} } = req.body;

    if (!type && !role) {
      return res.status(400).json({
        success: false,
        message: "Interview type and role are required",
      });
    }
    const result = await graph.invoke({
      action: "start",
      role,
      type,
      useResume,
      resume,
    });

    const questions = result.questions;

    if (!questions || questions.length === 0) {
      return res.status(500).json({
        success: false,
        message: "Failed to generate interview questions",
      });
    }

    const interview = await Interview.create({
      userId,
      type,
      role,
      useResume,
      questions,
      currentQuestion: 0,
      status: "in-progress",
    });

    await redis.del(`interviews:${userId}`);

    return res.status(200).json({
      success: true,
      interviewId: interview._id,
      currentQuestion: 0,
      totalQuestions: interview.questions.length,
      question: interview.questions[0],
    });
  } catch (error) {
    console.error("Error starting interview:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to start interview",
    });
  }
};

export const submitAnswer = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { interviewId, answer } = req.body;
    if (!interviewId || !answer) {
      return res.status(400).json({
        success: false,
        message: "Interview ID and answer are required",
      });
    }

    const interview = await Interview.findOne({ _id: interviewId, userId });
    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    if (interview.status === "completed") {
      return res.status(400).json({
        success: false,
        message: "Interview already completed",
      });
    }

    const index = interview.currentQuestion;
    const currquestion = interview.questions[index];
    if (!currquestion) {
      return res.status(400).json({
        success: false,
        message: "Invalid question index",
      });
    }

    currquestion.userAnswer = answer;
    const completed =
      interview.currentQuestion + 1 >= interview.questions.length;

    const result = await graph.invoke({
      action: "feedback",
      question: currquestion.question,
      answer,
      difficulty: currquestion.difficulty,
      completed,
      role: interview.role,
      type: interview.type,
      questions: interview.questions,
    });

    currquestion.feedback = result.feedback;
    interview.currentQuestion++;

    if (completed) {
      interview.status = "completed";

      interview.overallScore = result.report.overallScore;
      interview.summary = result.report.summary;
      interview.strengths = result.report.strengths;
      interview.weaknesses = result.report.weaknesses;
      interview.recommendations = result.report.recommendations;
      await redis.del(`interviews:${userId}`);

      await interview.save();
      return res.status(200).json({
        success: true,
        completed: true,
        interview,
        feedback: result.feedback,
      });
    }

    await interview.save();
    await redis.del(`interviews:${userId}`);

    return res.status(200).json({
      success: true,
      completed: false,
      currentQuestion: interview.currentQuestion,
      question: interview.questions[interview.currentQuestion],

      feedback: result.feedback,
    });
  } catch (error) {
    console.error("Error submitting answer:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit answer",
    });
  }
};

export const getInterview = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { id } = req.params;

    const interview = await Interview.findOne({ _id: id, userId });
    if (!interview) {
      return res.status(404).json({
        success: false,
        message: "Interview not found",
      });
    }

    return res.status(200).json({
      success: true,
      interview,
    });
  } catch (error) {
    console.error("Error submitting answer:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to submit answer",
    });
  }
};

export const getAllInterviews = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    const cache = await redis.get(`interviews:${userId}`);

    if (cache) {
      console.log("Data served from Redis");
      return res.status(200).json(JSON.parse(cache));
    }

    const interviews = await Interview.find({ userId }).sort({
      createdAt: -1,
    });

    const completed = interviews.filter(
      (interview) => interview.status === "completed",
    );

    const totalQuestions = interviews.reduce(
      (sum, interview) => sum + (interview.questions?.length || 0),
      0,
    );

    const averageScore =
      completed.length > 0
        ? Number(
            (
              completed.reduce(
                (sum, interview) => sum + (interview.overallScore || 0),
                0,
              ) / completed.length
            ).toFixed(1),
          )
        : 0;

    const getAverageData = (list) => {
      const emptyData = [
        { skill: "Correctness", score: 0 },
        { skill: "Clarity", score: 0 },
        { skill: "Relevance", score: 0 },
        { skill: "Detail", score: 0 },
        { skill: "Efficiency", score: 0 },
        { skill: "Communication", score: 0 },
        { skill: "Problem Solving", score: 0 },
        { skill: "Creativity", score: 0 },
      ];

      const questionCount = list.reduce(
        (sum, interview) => sum + (interview.questions?.length || 0),
        0,
      );

      if (!questionCount) {
        return emptyData;
      }

      const total = {
        correctness: 0,
        clarity: 0,
        relevance: 0,
        detail: 0,
        efficiency: 0,
        communication: 0,
        problemSolving: 0,
        creativity: 0,
      };

      list.forEach((interview) => {
        interview.questions.forEach((question) => {
          const feedback = question.feedback || {};

          total.correctness += feedback.correctness || 0;
          total.clarity += feedback.clarity || 0;
          total.relevance += feedback.relevance || 0;
          total.detail += feedback.detail || 0;
          total.efficiency += feedback.efficiency || 0;
          total.communication += feedback.communication || 0;
          total.problemSolving += feedback.problemSolving || 0;
          total.creativity += feedback.creativity || 0;
        });
      });

      return [
        {
          skill: "Correctness",
          score: Math.round(total.correctness / questionCount),
        },
        {
          skill: "Clarity",
          score: Math.round(total.clarity / questionCount),
        },
        {
          skill: "Relevance",
          score: Math.round(total.relevance / questionCount),
        },
        {
          skill: "Detail",
          score: Math.round(total.detail / questionCount),
        },
        {
          skill: "Efficiency",
          score: Math.round(total.efficiency / questionCount),
        },
        {
          skill: "Communication",
          score: Math.round(total.communication / questionCount),
        },
        {
          skill: "Problem Solving",
          score: Math.round(total.problemSolving / questionCount),
        },
        {
          skill: "Creativity",
          score: Math.round(total.creativity / questionCount),
        },
      ];
    };

    const technicalInterviews = completed.filter(
      (interview) => interview.type === "technical",
    );

    const hrInterviews = completed.filter(
      (interview) => interview.type === "hr",
    );

    const technicalData = getAverageData(technicalInterviews);
    const hrData = getAverageData(hrInterviews);

    const payload = {
      success: true,
      interviews,
      stats: {
        totalInterviews: interviews.length,
        totalQuestions,
        completed: completed.length,
        averageScore,
      },
      technicalData,
      hrData,
      technicalCount: technicalInterviews.length,
      hrCount: hrInterviews.length,
    };

    await redis.set(`interviews:${userId}`, JSON.stringify(payload), "EX", 600);

    return res.status(200).json(payload);
  } catch (error) {
    console.error("Failed to fetch interviews:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fetch interviews",
    });
  }
};