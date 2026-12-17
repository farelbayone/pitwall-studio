import type { Config } from "@netlify/functions";

// Demo GitHub OAuth flow. It returns the GitHub username in the URL hash and does
// NOT create a signed session. Add a signed cookie before trusting it for real access control.
export default async (req: Request) => {
  const u = new URL(req.url);
  const code = u.searchParams.get("code");
  const id = process.env.GITHUB_CLIENT_ID;
  const secret = process.env.GITHUB_CLIENT_SECRET;
  if (!id || !secret) return new Response("GitHub OAuth is not configured", { status: 500 });
  if (!code)
    return Response.redirect("https://github.com/login/oauth/authorize?client_id=" + id + "&scope=read:user");
  const t = await (await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ client_id: id, client_secret: secret, code }),
  })).json();
  const me = await (await fetch("https://api.github.com/user", {
    headers: { authorization: "Bearer " + t.access_token, "user-agent": "pitwall-studio" },
  })).json();
  return Response.redirect(u.origin + "/#user=" + encodeURIComponent(me.login));
};

export const config: Config = { path: "/api/auth/github" };
