export const getAdminToken = () => localStorage.getItem("adminToken") || "";

export const parseJwtPayload = (token) => {
  try {
    const [, payload] = token.split(".");
    if (!payload) return null;
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const decoded = atob(normalized);
    return JSON.parse(decoded);
  } catch (error) {
    return null;
  }
};

export const validateAdminToken = (token) => {
  if (!token) {
    return { valid: false, reason: "missing" };
  }

  const payload = parseJwtPayload(token);
  if (!payload) {
    return { valid: false, reason: "malformed" };
  }

  if (payload.role !== "admin") {
    return { valid: false, reason: "forbidden-role" };
  }

  if (payload.exp && Date.now() >= payload.exp * 1000) {
    return { valid: false, reason: "expired" };
  }

  return { valid: true, payload };
};
