import api, { setAccessToken } from "./axios";

const login = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data.user;
};

const logout = async () => {
  await api.post("/auth/logout", {});
  setAccessToken(null);
};

const fetchMe = async () => {
  const res = await api.get("/auth/me");
  return res.data.user;
};

export { login, logout, fetchMe };
