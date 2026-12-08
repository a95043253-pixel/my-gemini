export default async (request) => {
  const url = new URL(request.url);
  url.hostname = "https://googleapis.com";
  return fetch(url.toString(), request);
};
export const config = { path: "/*" };
