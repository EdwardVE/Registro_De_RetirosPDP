import { api } from "../api/axios";
import type { CorrespondentResponse } from "../types/correspondent";

export const getCorrespondents = async (): Promise<CorrespondentResponse[]> => {
  const response = await api.get("/correspondents/");
  return response.data;
};
