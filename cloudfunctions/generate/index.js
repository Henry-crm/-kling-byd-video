const cloud = require('wx-server-sdk');
cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });

exports.main = async (event, context) => {
  const KLING_API_KEY = process.env.KLING_API_KEY;
  const KLING_BASE_URL = process.env.KLING_BASE_URL || "https://api-beijing.klingai.com";
  const { prompt, duration } = event;
  if (!prompt) return { msg: "prompt不能为空" };

  try {
    const fetch = require('node-fetch');
    const resp = await fetch(`${KLING_BASE_URL}/v1/videos/text2video`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${KLING_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: prompt,
        negative_prompt: "水印、文字、logo、模糊、变形、低画质",
        duration: duration || 10
      })
    });
    const result = await resp.json();
    return result;
  } catch (e) {
    return { error: e.message };
  }
};
