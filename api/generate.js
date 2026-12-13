const KLING_API_KEY = process.env.KLING_API_KEY;
const KLING_BASE_URL = process.env.KLING_BASE_URL || "https://api-beijing.klingai.com";

export default async function handler(req) {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({msg:"仅支持POST"}), {status:405});
  }
  const body = await req.json();
  const { prompt, duration } = body;
  if (!prompt) return new Response(JSON.stringify({msg:"prompt不能为空"}), {status:400});

  try {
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
    return new Response(JSON.stringify(result), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (e) {
    return new Response(JSON.stringify({error: e.message}), {status:500});
  }
}
