import API from "./axios";

export const getAdSpaces = () =>
  API.get("/adspaces");

export const createAdSpace = (data) =>
  API.post("/adspaces", data);
