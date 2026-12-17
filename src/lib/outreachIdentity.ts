import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";

const issuer = "https://token.actions.githubusercontent.com";
const keys = createRemoteJWKSet(new URL(issuer + "/.well-known/jwks"));
const repo = "abhipatel8675/amex-outreach";
const branch = "refs/heads/main";
const workflow = repo + "/.github/workflows/dashboard.yml@" + branch;

// Scope GitHub identity to the read-only dashboard mirror. It cannot enqueue,
// approve, send, or write to the sales pipeline.
export async function verifyMirror(token: string, getKey: JWTVerifyGetKey = keys) {
  if (!token || token.length > 16384 || !token.startsWith("eyJ")) return false;
  try {
    const { payload } = await jwtVerify(token, getKey, {
      issuer, audience: "https://amextechnology.com/api/outreach/sync",
      algorithms: ["RS256"], requiredClaims: ["exp", "iat", "sub"], maxTokenAge: "5m",
    });
    return payload.repository_id === "1424794708" && payload.repository_owner_id === "244632762"
      && payload.repository === repo && payload.ref === branch && payload.workflow_ref === workflow
      && (!payload.job_workflow_ref || payload.job_workflow_ref === workflow)
      && ["push", "workflow_dispatch", "schedule"].includes(String(payload.event_name));
  } catch {
    return false;
  }
}
