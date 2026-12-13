const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export type FieldErrors = Record<string, string>;

export type ApiResult = { ok: true; message: string } | { ok: false; message: string; fieldErrors: FieldErrors };

type ValidationIssue = { loc: (string | number)[]; msg: string };

/** POST JSON to the FastAPI backend and turn 422 validation errors into per-field messages. */
export async function postJson(path: string, body: unknown): Promise<ApiResult> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/api/v1${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return { ok: false, message: "We couldn't reach the server. Please try again.", fieldErrors: {} };
  }

  const data = await res.json().catch(() => ({}));
  if (res.ok) return { ok: true, message: data.message ?? "Thank you." };

  const fieldErrors: FieldErrors = {};
  if (res.status === 422 && Array.isArray(data.detail)) {
    for (const issue of data.detail as ValidationIssue[]) {
      const field = String(issue.loc.at(-1));
      fieldErrors[field] = issue.msg.replace(/^Value error, /, "");
    }
  }
  return { ok: false, message: "Please check the highlighted fields.", fieldErrors };
}
