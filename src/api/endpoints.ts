import { apiClient } from './axios';
import type {
  LoginResponse,
  OverviewResponse,
  AcquisitionResponse,
  ActivationResponse,
  RetentionSummary,
  RevenueStats,
  TransactionStats,
  EngagementStats,
} from '@/constants/mockData';
import { MOCK_LOGIN } from '@/constants/mockData';

const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function login(email: string, password: string): Promise<LoginResponse> {
  // Keeping login mocked as before unless there's an actual /admin/login endpoint
  await delay(300);
  if (email.trim().toLowerCase() === 'admin@linq.so' && password.trim() === 'admin') return MOCK_LOGIN;
  throw new Error('Invalid credentials');
}

export async function getOverview(): Promise<OverviewResponse> {
  const { data } = await apiClient.get<OverviewResponse>('/admin/dashboard/overview');
  return data;
}

export async function getAcquisition(
  from: string,
  to: string,
  granularity: 'daily' | 'weekly' | 'monthly'
): Promise<AcquisitionResponse> {
  const { data } = await apiClient.get<AcquisitionResponse>('/admin/dashboard/users', {
    params: { from, to, granularity },
  });
  return data;
}

export async function getActivationFunnel(cohortMonth?: string): Promise<ActivationResponse> {
  const { data } = await apiClient.get<ActivationResponse>('/admin/dashboard/activation-funnel', {
    params: cohortMonth ? { cohort_month: cohortMonth } : undefined,
  });
  return data;
}

export async function getRetentionSummary(fromMonth?: string, toMonth?: string): Promise<RetentionSummary> {
  // Note: API spec from Phase 1 takes cohort_month or from/to, passing both
  const { data } = await apiClient.get<RetentionSummary>('/admin/dashboard/retention-summary', {
    params: { from_month: fromMonth, to_month: toMonth },
  });
  return data;
}

export async function getRevenue(from?: string, to?: string): Promise<RevenueStats> {
  const { data } = await apiClient.get<RevenueStats>('/admin/dashboard/revenue', {
    params: { from, to },
  });
  return data;
}

export async function getTransactions(from?: string, to?: string): Promise<TransactionStats> {
  const { data } = await apiClient.get<TransactionStats>('/admin/dashboard/transactions', {
    params: { from, to },
  });
  return data;
}

export async function getEngagement(from?: string, to?: string): Promise<EngagementStats> {
  const { data } = await apiClient.get<EngagementStats>('/admin/dashboard/engagement', {
    params: { from, to },
  });
  return data;
}
