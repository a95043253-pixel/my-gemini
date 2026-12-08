const REAL_API_KEY = "把这里替换成你真实的AQ开头密钥";

export default async (request) => {
  const url = new URL(request.url);
  url.hostname = "https://googleapis.com";
  
  const headers = new Headers(request.headers);
  // 自动把 WorkBuddy 发来的假 Key 替换成你真实的 AQ. 密钥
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
