export default async (request) => {
  const REAL_API_KEY = Deno.env.get("GEMINI_KEY");
  const url = new URL(request.url);
  url.hostname = "https://googleapis.com";
  
  const headers = new Headers(request.headers);
  headers.set("Authorization", `Bearer ${REAL_API_KEY}`);
  headers.set("x-goog-api-key", REAL_API_KEY);

  return fetch(url.toString(), {
    method: request.method,
    headers: headers,
    body: request.body,
    redirect: "follow"
  });
};

export const config = { path: "/*" };
