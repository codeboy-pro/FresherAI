import mongoose from "mongoose";

import redis from "../../../shared/redis/redis.js";
import graph from "../graph/roadmap.graph.js";
import Roadmap from "../models/roadmap.model.js";

const CACHE_TTL_SECONDS = 3600;

// Redis uses ioredis in your project.
const getCachedData = async (key) => {
  try {
    const cachedValue = await redis.get(key);

    if (!cachedValue) {
      return null;
    }

    return JSON.parse(cachedValue);
  } catch (error) {
    console.error(`Unable to read cache for ${key}:`, error.message);
    return null;
  }
};

const setCachedData = async (key, data) => {
  try {
    await redis.set(key, JSON.stringify(data), "EX", CACHE_TTL_SECONDS);
  } catch (error) {
    console.error(`Unable to write cache for ${key}:`, error.message);
  }
};

const invalidateCache = async (key) => {
  try {
    await redis.del(key);
  } catch (error) {
    console.error(`Unable to invalidate cache for ${key}:`, error.message);
  }
};

export const generateRoadmap = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { role, targetPackage, useResume = false, resume } = req.body;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (typeof role !== "string" || !role.trim()) {
      return res.status(400).json({
        success: false,
        message: "A valid role is required",
      });
    }

    const isValidPackage =
      (typeof targetPackage === "string" && targetPackage.trim() !== "") ||
      (typeof targetPackage === "number" &&
        Number.isFinite(targetPackage) &&
        targetPackage > 0);

    if (!isValidPackage) {
      return res.status(400).json({
        success: false,
        message: "A valid target package is required",
      });
    }

    if (typeof useResume !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "useResume must be true or false",
      });
    }

    if (
      useResume &&
      (!resume ||
        typeof resume !== "object" ||
        Array.isArray(resume) ||
        Object.keys(resume).length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Resume data is required when useResume is true",
      });
    }

    const result = await graph.invoke({
      role: role.trim(),
      targetPackage:
        typeof targetPackage === "string"
          ? targetPackage.trim()
          : targetPackage,
      useResume,
      resume,
    });

    if (
      !result?.roadmap ||
      typeof result.roadmap !== "object" ||
      Array.isArray(result.roadmap)
    ) {
      throw new Error("Roadmap generation returned invalid data");
    }

    const roadmap = await Roadmap.create({
      ...result.roadmap,
      // Keep the authenticated user's ID authoritative.
      userId,
    });

    const roadmapCacheKey = `roadmap:${userId}:${roadmap._id}`;
    const userRoadmapsCacheKey = `userRoadmaps:${userId}`;

    // Clear the list cache after creating a roadmap.
    await invalidateCache(userRoadmapsCacheKey);

    // Cache the individual roadmap using both user ID and roadmap ID.
    await setCachedData(roadmapCacheKey, roadmap);

    return res.status(201).json({
      success: true,
      message: "Roadmap generated successfully",
      data: roadmap,
    });
  } catch (error) {
    console.error("Error in generateRoadmap:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate roadmap",
    });
  }
};

export const getAllRoadmap = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const cacheKey = `userRoadmaps:${userId}`;
    const cachedRoadmaps = await getCachedData(cacheKey);

    if (cachedRoadmaps !== null) {
      return res.status(200).json({
        success: true,
        fromCache: true,
        data: cachedRoadmaps,
      });
    }

    const roadmaps = await Roadmap.find({ userId }).sort({
      createdAt: -1,
    });

    await setCachedData(cacheKey, roadmaps);

    return res.status(200).json({
      success: true,
      fromCache: false,
      data: roadmaps,
    });
  } catch (error) {
    console.error("Error in getAllRoadmap:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch roadmaps",
    });
  }
};

export const getRoadmapById = async (req, res) => {
  try {
    const userId = req.headers["x-user-id"];
    const { id } = req.params;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid roadmap ID",
      });
    }

    const cacheKey = `roadmap:${userId}:${id}`;
    const cachedRoadmap = await getCachedData(cacheKey);

    if (cachedRoadmap !== null) {
      return res.status(200).json({
        success: true,
        fromCache: true,
        data: cachedRoadmap,
      });
    }

    const roadmap = await Roadmap.findOne({
      _id: id,
      userId,
    });

    if (!roadmap) {
      return res.status(404).json({
        success: false,
        message: "Roadmap not found",
      });
    }

    await setCachedData(cacheKey, roadmap);

    return res.status(200).json({
      success: true,
      fromCache: false,
      data: roadmap,
    });
  } catch (error) {
    console.error("Error in getRoadmapById:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch roadmap",
    });
  }
};
