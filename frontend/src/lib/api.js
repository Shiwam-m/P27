import axios from "axios";
import { useCallback, useEffect, useState } from "react";

const BASE = (import.meta.env.VITE_BACKEND_URL || "http://localhost:8000").replace(/\/$/, "");
const FORMSPREE_URL = (import.meta.env.VITE_FORMSPREE_URL || "").trim();

export const API_BASE = `${BASE}/api`;

export const fetchProjects = () => axios.get(`${API_BASE}/projects`).then((r) => r.data);
export const fetchExperience = () => axios.get(`${API_BASE}/experience`).then((r) => r.data);

export async function submitContact(payload) {
  if (FORMSPREE_URL) {
    const res = await axios.post(
      FORMSPREE_URL,
      {
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: `Portfolio Contact from ${payload.name.trim()}`,
        message: payload.message.trim(),
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
      }
    );
    if (import.meta.env.DEV) {
      console.log("[Formspree response]", res.status, res.data);
    }
    return res;
  }

  return axios.post(`${API_BASE}/contact`, payload);
}

export function useResource(fetcher) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fetcher();
      setState({ data, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error });
    }
  }, [fetcher]);
  useEffect(() => {
    load();
  }, [load]);
  return { ...state, retry: load };
}
