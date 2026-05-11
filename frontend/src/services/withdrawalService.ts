import { api } from "../api/axios";

import type {
  WithdrawalRequest,
  WithdrawalResponse,
} from "../types/withdrawal";

export const createWithdrawal = async (
  data: WithdrawalRequest,
): Promise<WithdrawalResponse> => {
  const response = await api.post("/withdrawals/", data);

  return response.data;
};
