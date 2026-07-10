import { format, parseISO } from "date-fns";
import type { Feedback } from "@/types/feedback";

function escapeCell(value: string | number | boolean): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

/** Serialise feedback rows to CSV text. */
export function feedbackToCsv(rows: Feedback[]): string {
  const headers = [
    "Date",
    "Rating",
    "Category",
    "Recommend",
    "Nickname",
    "Message",
  ];
  const lines = rows.map((r) =>
    [
      format(parseISO(r.created_at), "yyyy-MM-dd HH:mm"),
      r.rating,
      r.category,
      r.recommend ? "Yes" : "No",
      r.nickname ?? "",
      r.message,
    ]
      .map(escapeCell)
      .join(","),
  );
  return [headers.join(","), ...lines].join("\n");
}

/** Trigger a browser download of the given feedback as a CSV file. */
export function downloadCsv(rows: Feedback[], filename = "anri-voice-feedback.csv") {
  const csv = feedbackToCsv(rows);
  const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
