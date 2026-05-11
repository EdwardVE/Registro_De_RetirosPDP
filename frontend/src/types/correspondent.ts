export interface CorrespondentResponse {
  id: string;
  name: string;
  daily_limit: string;
  current_balance: string;
  is_blocked: boolean;
  blocked_until: string | null;
  created_at: string;
}
