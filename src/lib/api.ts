export type ApiError = {
  status: number;
  code: string;
  message: string;
  details?: unknown;
};

export class ApiException extends Error {
  status: number;
  code: string;
  details?: unknown;
  constructor(err: ApiError) {
    super(err.message);
    this.status = err.status;
    this.code = err.code;
    this.details = err.details;
  }
}

type Options = {
  method?: "GET" | "POST" | "PATCH" | "DELETE" | "PUT";
  body?: unknown;
  signal?: AbortSignal;
};

async function request<T>(path: string, opts: Options = {}): Promise<T> {
  const res = await fetch(path, {
    method: opts.method ?? "GET",
    credentials: "include",
    headers: opts.body ? { "Content-Type": "application/json" } : undefined,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
    signal: opts.signal,
  });

  const isJson = res.headers.get("content-type")?.includes("application/json");
  const data = isJson ? await res.json().catch(() => null) : null;

  if (!res.ok) {
    const errPayload = (data as { error?: ApiError } | null)?.error;
    throw new ApiException({
      status: res.status,
      code: errPayload?.code ?? "request_failed",
      message: errPayload?.message ?? `Request failed (${res.status})`,
      details: errPayload?.details,
    });
  }
  return data as T;
}

export type AuthUser = { id: string; email: string; name: string; plan: string };

export type ChatSummary = {
  id: string;
  title: string;
  mode: string;
  createdAt: string;
  updatedAt: string;
};

export type ChatMessage = {
  id: string;
  chatId: string;
  role: "user" | "assistant" | "system";
  content: string;
  attachments: unknown | null;
  createdAt: string;
};

export const api = {
  auth: {
    me: () => request<{ user: AuthUser }>("/api/auth/me"),
    signup: (body: { email: string; password: string; name: string }) =>
      request<{ user: AuthUser; accessToken: string }>("/api/auth/signup", {
        method: "POST",
        body,
      }),
    login: (body: { email: string; password: string }) =>
      request<{ user: AuthUser; accessToken: string }>("/api/auth/login", {
        method: "POST",
        body,
      }),
    logout: () => request<{ ok: true }>("/api/auth/logout", { method: "POST" }),
    refresh: () =>
      request<{ user: AuthUser; accessToken: string }>("/api/auth/refresh", {
        method: "POST",
      }),
  },
  chats: {
    list: () => request<{ chats: ChatSummary[] }>("/api/chats"),
    create: (body: { title?: string; mode?: string }) =>
      request<{ chat: ChatSummary }>("/api/chats", { method: "POST", body }),
    get: (id: string) =>
      request<{ chat: ChatSummary; messages: ChatMessage[] }>(`/api/chats/${id}`),
    update: (id: string, body: { title?: string; mode?: string }) =>
      request<{ chat: ChatSummary }>(`/api/chats/${id}`, { method: "PATCH", body }),
    remove: (id: string) =>
      request<{ ok: true }>(`/api/chats/${id}`, { method: "DELETE" }),
    sendMessage: (id: string, content: string) =>
      request<{ messages: ChatMessage[] }>(`/api/chats/${id}/messages`, {
        method: "POST",
        body: { content },
      }),
  },
};
