export type AdminProfile = {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  created_at: string;
  last_login_at: string | null;
};

export type AdminLoginResponse = {
  access_token: string;
  token_type: string;
  expires_at: string;
  admin: AdminProfile;
};

export type DatePeriod = {
  from_date: string;
  to_date: string;
  timezone: string;
};

export type OverviewKpis = {
  total_users: number;
  new_users_in_period: number;
  total_businesses: number;
  published_businesses: number;
  businesses_published_in_period: number;
  page_views_in_period: number;
  active_subscriptions: number;
  trialing_subscriptions: number;
  revenue_in_period: number;
  successful_payments_in_period: number;
  currency: string;
};

export type OverviewResponse = {
  period: DatePeriod;
  kpis: OverviewKpis;
  notes?: string[];
};

export type TrendSeries = {
  labels: string[];
  data: number[];
};

export type TrendsResponse = {
  period: DatePeriod;
  series: {
    new_users: TrendSeries;
    businesses_published: TrendSeries;
    page_views: TrendSeries;
    revenue_inr: TrendSeries;
  };
};

export type PaginatedResponse<T> = {
  page: number;
  page_size: number;
  total: number;
  items: T[];
};

export type AdminUserRow = {
  id: number;
  name: string;
  email: string;
  auth_provider: string | null;
  created_at: string | null;
  business_count: number;
};

export type AdminBusinessRow = {
  id: number;
  name: string;
  username: string;
  category: string | null;
  is_published: boolean;
  published_at: string | null;
  owner_id: number;
  owner_name: string;
  owner_email: string;
  public_url: string;
};

export type AdminSubscriptionRow = {
  id: number;
  user_id: number;
  user_name: string;
  user_email: string;
  plan_code: string | null;
  status: string;
  trial_start: string | null;
  trial_end: string | null;
  current_start: string | null;
  current_end: string | null;
  cancel_at_cycle_end: boolean;
  created_at: string | null;
};

export type SubscriptionsResponse = PaginatedResponse<AdminSubscriptionRow> & {
  distribution: Record<string, number>;
};

export type AdminPaymentRow = {
  id: number;
  user_id: number;
  subscription_id: number | null;
  razorpay_payment_id: string | null;
  amount: number;
  currency: string;
  status: string;
  created_at: string | null;
};

export type RevenueResponse = PaginatedResponse<AdminPaymentRow> & {
  period: DatePeriod;
  summary: {
    gross_successful_amount: number;
    successful_payments: number;
    other_status_payments: number;
    currency: string;
  };
};

export type DateRangeQuery = {
  from_date: string;
  to_date: string;
  timezone_name: string;
};

export type FeedbackSummaryResponse = {
  total_feedback: number;
  average_rating: number | null;
  rating_distribution: Record<string, number>;
  unrated_feedback?: number;
  category_distribution: Record<string, number>;
  filters?: {
    from_date: string | null;
    to_date: string | null;
    category: string | null;
    timezone: string;
  };
};

export type AdminFeedbackRow = {
  feedback_id: number;
  user_id: number;
  user_name: string | null;
  user_email: string | null;
  category: string | null;
  rating: number | null;
  message: string | null;
  email: string | null;
  contact_permission: boolean;
  created_at: string | null;
};

export type FeedbackListResponse = {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  items: AdminFeedbackRow[];
};

export type UserFeedbackItem = {
  feedback_id: number;
  category: string | null;
  rating: number | null;
  message: string | null;
  email: string | null;
  contact_permission: boolean;
  created_at: string | null;
};

export type UserFeedbackResponse = {
  user: {
    user_id: number;
    user_name: string | null;
    user_email: string | null;
  };
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  items: UserFeedbackItem[];
};
