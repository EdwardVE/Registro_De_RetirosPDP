export interface WithdrawalRequest {
  correspondent_id: string;
  amount: number;
  channel: string;
}

export interface WithdrawalResponse {
  id: string;
  correspondent_id: string;
  amount: number;
  status: string;
  failure_reason?: string;
  channel: string;
}
