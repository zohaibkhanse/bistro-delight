const request = async (path, options = {}) => {
  const response = await fetch(path, {
    credentials: "include",
    ...options,
    headers: {
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers
    }
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `Request failed (${response.status})`);
  }
  return payload;
};

export const api = {
  login: (data) => request("/api/auth/login", { method: "POST", body: JSON.stringify(data) }),
  me: () => request("/api/auth/me"),
  logout: () => request("/api/auth/logout", { method: "POST" }),
  publicMenus: () => request("/api/menus"),
  adminMenus: () => request("/api/menus/admin/all"),
  createMenu: (data) => request("/api/menus", { method: "POST", body: JSON.stringify(data) }),
  updateMenu: (id, data) => request(`/api/menus/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteMenu: (id) => request(`/api/menus/${id}`, { method: "DELETE" })
};
