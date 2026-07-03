const API_BASE = "/api";

function getToken() {
  return localStorage.getItem("todo_token");
}
function setSession(authResponse) {
  localStorage.setItem("todo_token", authResponse.token);
  localStorage.setItem("todo_user", JSON.stringify({
    id: authResponse.id,
    name: authResponse.name,
    email: authResponse.email
  }));
}
function getCurrentUser() {
  const raw = localStorage.getItem("todo_user");
  return raw ? JSON.parse(raw) : null;
}
function clearSession() {
  localStorage.removeItem("todo_token");
  localStorage.removeItem("todo_user");
}
function requireAuth() {
  if (!getToken()) {
    window.location.href = "index.html";
  }
}

async function apiRequest(path, { method = "GET", body = null, auth = true } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = "Bearer " + token;
  }

  const response = await fetch(API_BASE + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined
  });

  let data = null;
  const text = await response.text();
  try { data = text ? JSON.parse(text) : null; } catch (e) { data = { message: text }; }

  if (!response.ok) {
    const message = (data && (data.message || Object.values(data)[0])) || "Request failed";
    throw new Error(message);
  }
  return data;
}

// ---- Auth endpoints ----
const AuthAPI = {
  signup: (payload) => apiRequest("/auth/signup", { method: "POST", body: payload, auth: false }),
  login: (payload) => apiRequest("/auth/login", { method: "POST", body: payload, auth: false }),
  resetPassword: (payload) => apiRequest("/auth/reset-password", { method: "POST", body: payload, auth: false }),
};

// ---- Task endpoints ----
const TaskAPI = {
  getAll: () => apiRequest("/tasks"),
  getById: (id) => apiRequest(`/tasks/${id}`),
  create: (payload) => apiRequest("/tasks", { method: "POST", body: payload }),
  update: (id, payload) => apiRequest(`/tasks/${id}`, { method: "PUT", body: payload }),
  remove: (id) => apiRequest(`/tasks/${id}`, { method: "DELETE" }),
};

// ---- User endpoints ----
const UserAPI = {
  getAll: () => apiRequest("/users"),
};
