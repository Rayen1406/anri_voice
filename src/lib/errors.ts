import type { TFunction } from "i18next";
import { toast } from "sonner";

/** Stable keys for the kinds of error we surface to users. */
export type ErrorKey =
  | "network"
  | "notConfigured"
  | "setupMissing"
  | "storageMissing"
  | "permission"
  | "invalidCredentials"
  | "tooLarge"
  | "rateLimited"
  | "generic";

interface Rawish {
  message?: unknown;
  error_description?: unknown;
  code?: unknown;
  status?: unknown;
  statusCode?: unknown;
}

function textOf(err: unknown): string {
  if (typeof err === "string") return err;
  if (err && typeof err === "object") {
    const e = err as Rawish;
    return String(e.message ?? e.error_description ?? "");
  }
  return "";
}

function statusOf(err: unknown): number | undefined {
  if (err && typeof err === "object") {
    const e = err as Rawish;
    const raw = e.status ?? e.statusCode;
    const n = typeof raw === "string" ? Number(raw) : (raw as number | undefined);
    return typeof n === "number" && !Number.isNaN(n) ? n : undefined;
  }
  return undefined;
}

/** Classify any thrown value into a known error key. */
export function classifyError(err: unknown): ErrorKey {
  const msg = textOf(err).toLowerCase();
  const status = statusOf(err);

  if (
    /failed to fetch|networkerror|network error|load failed|fetch failed|err_network|timeout/.test(
      msg,
    )
  ) {
    return "network";
  }
  if (/not configured|missing .*(url|key)|supabase is not configured/.test(msg)) {
    return "notConfigured";
  }
  if (/bucket not found|bucket.*does not exist/.test(msg)) {
    return "storageMissing";
  }
  if (/schema cache|does not exist|relation .* does not exist|undefined table|42p01/.test(msg)) {
    return "setupMissing";
  }
  if (/invalid login credentials|invalid email or password|email not confirmed/.test(msg)) {
    return "invalidCredentials";
  }
  if (
    /row-level security|violates row-level security|permission denied|not authorized|unauthorized|42501/.test(
      msg,
    ) ||
    status === 401 ||
    status === 403
  ) {
    return "permission";
  }
  if (/maximum allowed size|payload too large|exceeded the maximum|too large|413/.test(msg) || status === 413) {
    return "tooLarge";
  }
  if (/rate limit|too many requests|429/.test(msg) || status === 429) {
    return "rateLimited";
  }
  return "generic";
}

/** Turn any thrown value into a friendly, translated message. */
export function getErrorMessage(err: unknown, t: TFunction): string {
  return t(`errors.${classifyError(err)}`);
}

/** Show a friendly error toast. Optionally override the title. */
export function notifyError(err: unknown, t: TFunction, title?: string): void {
  toast.error(title ?? t("errors.title"), {
    description: getErrorMessage(err, t),
  });
  if (import.meta.env.DEV) console.error("[ANRI Voice]", err);
}
