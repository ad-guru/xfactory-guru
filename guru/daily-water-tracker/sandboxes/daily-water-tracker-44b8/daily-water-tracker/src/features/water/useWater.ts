"use client";

import { useEffect, useState } from "react";
import { apiUrl } from "../../lib/url";
import { toLocalDay } from "./dates";
import type { Overview } from "./types";

async function request(url: URL, options?: RequestInit) {
  const response = await fetch(url, options);
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error ?? "Could not complete the request. Please try again.");
  }
  return response;
}

export function useWater() {
  const [today, setToday] = useState("");
  const [overview, setOverview] = useState<Overview | null>(null);
  const [loadError, setLoadError] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [notice, setNotice] = useState("");
  const [actionError, setActionError] = useState("");

  async function refresh() {
    const current = toLocalDay();
    setToday(current);
    setLoadError("");
    const url = apiUrl("api/entries");
    url.searchParams.set("today", current);
    try {
      setOverview(await (await request(url, { cache: "no-store" })).json());
    } catch {
      setLoadError("Could not load your water entries. Please try again.");
    }
  }

  useEffect(() => { void refresh(); }, []);

  async function mutate(key: string, url: URL, options: RequestInit, success: string) {
    setBusy(key);
    setNotice("");
    setActionError("");
    try {
      await request(url, options);
      setNotice(success);
      await refresh();
      return true;
    } catch (error) {
      setActionError(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      return false;
    } finally {
      setBusy(null);
    }
  }

  function add(day: string, amount: number) {
    return mutate("save", apiUrl("api/entries"), {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ day, amount }),
    }, "Water intake logged.");
  }

  function remove(id: string) {
    const url = apiUrl("api/entries");
    url.searchParams.set("id", id);
    return mutate(id, url, { method: "DELETE" }, "Entry deleted.");
  }

  return { today, overview, loadError, busy, notice, actionError, refresh, add, remove };
}
