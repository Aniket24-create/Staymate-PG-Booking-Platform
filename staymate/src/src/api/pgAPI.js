/**
 * PG API — connects React frontend to Express backend
 */

import API from "./axiosInstance";

/** Get all PGs with optional filters */
export const fetchAllPGs = async (params = {}) => {
  const { data } = await API.get("/pg", { params });
  return data;
};

/** Get single PG by ID */
export const fetchPGById = async (id) => {
  const { data } = await API.get(`/pg/${id}`);
  return data;
};

/** Get owner's own listings */
export const fetchOwnerPGs = async () => {
  const { data } = await API.get("/pg/owner/my");
  return data;
};

/** Add new PG (owner only) — supports image URLs as JSON */
export const addNewPG = async (pgData) => {
  const { data } = await API.post("/pg/add", pgData);
  return data;
};

/** Add new PG with file uploads (multipart/form-data) */
export const addNewPGWithFiles = async (formData) => {
  const { data } = await API.post("/pg/add", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return data;
};

/** Update PG */
export const updatePGById = async (id, pgData) => {
  const { data } = await API.put(`/pg/update/${id}`, pgData);
  return data;
};

/** Delete PG */
export const deletePGById = async (id) => {
  const { data } = await API.delete(`/pg/delete/${id}`);
  return data;
};
