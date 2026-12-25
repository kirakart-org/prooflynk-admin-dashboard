import ProtectedRoute from "@/components/auth/protected-route";
import AppLayout from "@/components/layout/app-layout";
import AdminSettingsPage from "@/pages/main/admin-settings";
import AiCreditsPage from "@/pages/main/ai-credits";
import AnalyticsPage from "@/pages/main/analytics";
import BusinessesPage from "@/pages/main/businesses";
import EnquiriesPage from "@/pages/main/enquiries";
import FeedbackPage from "@/pages/main/feedback";
import OverviewPage from "@/pages/main/overview";
import PageViewsPage from "@/pages/main/page-views";
import { Error404Page } from "@/pages/main/pages";
import RevenuePage from "@/pages/main/revenue";
import SubscriptionsPage from "@/pages/main/subscriptions";
import UsersPage from "@/pages/main/users";
import LoginPage from "@/pages/others/auth/login";
import { Navigate, Route, Routes } from "react-router";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signin" element={<Navigate to="/login" replace />} />
      <Route path="/signup" element={<Navigate to="/login" replace />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/overview" replace />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/businesses" element={<BusinessesPage />} />
          <Route path="/subscriptions" element={<SubscriptionsPage />} />
          <Route path="/payments" element={<RevenuePage />} />
          <Route path="/page-views" element={<PageViewsPage />} />
          <Route path="/enquiries" element={<EnquiriesPage />} />
          <Route path="/feedback" element={<FeedbackPage />} />
          <Route path="/ai-credits" element={<AiCreditsPage />} />
          <Route path="/admin-settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      <Route path="/error-404" element={<Error404Page />} />
      <Route path="*" element={<Error404Page />} />
    </Routes>
  );
}
