import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import PublicLayout from './layouts/PublicLayout';
import DashboardLayout from './layouts/DashboardLayout';
import AdminLayout from './layouts/AdminLayout';
import { ProtectedRoute, AdminRoute, GuestRoute } from './components/layout/RouteGuards';
const Home = lazy(() => import('./pages/public/Home'));
const About = lazy(() => import('./pages/public/About'));
const Programs = lazy(() => import('./pages/public/Programs'));
const Membership = lazy(() => import('./pages/public/Membership'));
const Gallery = lazy(() => import('./pages/public/Gallery'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const UserDashboard = lazy(() => import('./pages/user/Dashboard'));
const Workouts = lazy(() => import('./pages/user/Workouts'));
const Progress = lazy(() => import('./pages/user/Progress'));
const Attendance = lazy(() => import('./pages/user/Attendance'));
const UserPayments = lazy(() => import('./pages/user/Payments'));
const Profile = lazy(() => import('./pages/user/Profile'));
const UserSettings = lazy(() => import('./pages/user/Settings'));
const AdminDashboard = lazy(() => import('./pages/admin/Dashboard'));
const Members = lazy(() => import('./pages/admin/Members'));
const Trainers = lazy(() => import('./pages/admin/Trainers'));
const Plans = lazy(() => import('./pages/admin/Plans'));
const AdminAttendance = lazy(() => import('./pages/admin/Attendance'));
const Payments = lazy(() => import('./pages/admin/Payments'));
const AdminGallery = lazy(() => import('./pages/admin/Gallery'));
const Notices = lazy(() => import('./pages/admin/Notices'));
const AdminSettings = lazy(() => import('./pages/admin/Settings'));
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-dark-900">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-2 border-lime-400/20 border-t-lime-400 rounded-full animate-spin" />
      <p className="text-xs text-gray-600 uppercase tracking-widest font-semibold">Loading</p>
    </div>
  </div>
);
const App = () => (
  <ThemeProvider>
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: { background: '#1a1a1a', color: '#fff', border: '1px solid #2a2a2a', borderRadius: '12px', fontSize: '14px' },
            success: { iconTheme: { primary: '#a3e635', secondary: '#0a0a0a' } },
            error: { iconTheme: { primary: '#ef4444', secondary: '#fff' } },
          }}
        />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/programs" element={<Programs />} />
              <Route path="/membership" element={<Membership />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
            <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
            <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
            <Route path="/forgot-password" element={<GuestRoute><ForgotPassword /></GuestRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
              <Route index element={<UserDashboard />} />
              <Route path="workouts" element={<Workouts />} />
              <Route path="progress" element={<Progress />} />
              <Route path="attendance" element={<Attendance />} />
              <Route path="payments" element={<UserPayments />} />
              <Route path="profile" element={<Profile />} />
              <Route path="settings" element={<UserSettings />} />
            </Route>
            <Route path="/admin" element={<AdminRoute><AdminLayout /></AdminRoute>}>
              <Route index element={<AdminDashboard />} />
              <Route path="members" element={<Members />} />
              <Route path="trainers" element={<Trainers />} />
              <Route path="plans" element={<Plans />} />
              <Route path="attendance" element={<AdminAttendance />} />
              <Route path="payments" element={<Payments />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="notices" element={<Notices />} />
              <Route path="settings" element={<AdminSettings />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </ThemeProvider>
);
export default App;
