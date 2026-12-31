import dotenv from "dotenv";
import axios from "axios";
dotenv.config();

const BASE_URL = "https://youtube.googleapis.com/youtube/v3/search";

const searchVideo = async (topic) => {
  try {
    let query = `Freecodecamp ${topic}`;
    let { data } = await axios.get(BASE_URL, {
      params: {
        key: process.env.YOUTUBE_API_KEY,
        part: "snippet",
        q: query,
        maxResults: 1,
        type: "video",
      },
    });

    if (data.items.length > 0) {
      const video = data.items[0];

      if (video.snippet.channelTitle.toLowerCase().includes("freecodecamp")) {
        return {
          title: video.snippet.title,
          channel: video.snippet.channelTitle,
          url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
        };
      }
    }

    query = `${topic} tutorial`;

    ({ data } = await axios.get(BASE_URL, {
      params: {
        key: process.env.YOUTUBE_API_KEY,
        part: "snippet",
        q: query,
        maxResults: 1,
        type: "video",
      },
    }));

    if (data.items.length > 0) {
      const video = data.items[0];

      return {
        title: video.snippet.title,
        channel: video.snippet.channelTitle,
        url: `https://www.youtube.com/watch?v=${video.id.videoId}`,
      };
    }

    return null;
  } catch (error) {
    console.error("YouTube video search failed:", error);
    return null;
  }
};

export default searchVideo;
