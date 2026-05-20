/**
 * Auth API — connects React frontend to Express backend
 */

import API from "./axiosInstance";

/** Register new user */
export const registerUser = async ({ name, email, password, role, phone }) => {
  const { data } = await API.post("/auth/register", { name, email, password, role, phone });
  if (data.token) localStorage.setItem("staymate_token", data.token);
  return data;
};

/** Login user */
export const loginUser = async ({ email, password }) => {
  const { data } = await API.post("/auth/login", { email, password });
  if (data.token) localStorage.setItem("staymate_token", data.token);
  return data;
};

/** Get current logged-in user */
export const getMe = async () => {
  const { data } = await API.get("/auth/me");
  return data;
};

/** Update profile */
export const updateProfile = async (profileData) => {
  const { data } = await API.put("/auth/update-profile", profileData);
  return data;
};

/** Logout (clears token) */
export const logoutUser = () => {
  localStorage.removeItem("staymate_token");
};
