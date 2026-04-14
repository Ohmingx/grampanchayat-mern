import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Home from './pages/Home';
import Members from './pages/Members';
import VillageInfo from './pages/VillageInfo';
import Awards from './pages/Awards';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Auth imports
import Login from './pages/Login';
import RegisterCitizen from './pages/auth/RegisterCitizen';
import OtpVerification from './pages/auth/OtpVerification';

// Admin imports
import AdminLayout from './components/AdminLayout';
import Dashboard from './pages/admin/Dashboard'; // Admin Dashboard
import ManageMembers from './pages/admin/ManageMembers';
import ManageDocuments from './pages/admin/ManageDocuments';
import ManageEvents from './pages/admin/ManageEvents';
import ManageAwards from './pages/admin/ManageAwards';
import ManageGallery from './pages/admin/ManageGallery';
import ManagePhoneNumbers from './pages/admin/ManagePhoneNumbers';
import ManageContacts from './pages/admin/ManageContacts';

// New Dashboards
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import StaffDashboard from './pages/staff/StaffDashboard';
import Profile from './pages/citizen/Profile';
import Family from './pages/citizen/Family';
import Property from './pages/citizen/Property';
import Documents from './pages/citizen/Documents';
import Apply from './pages/citizen/Apply';
import MyApplications from './pages/citizen/MyApplications';
import ApplicationDetail from './pages/common/ApplicationDetail'; // Shared
import StaffApplications from './pages/staff/StaffApplications';
import AdminApplications from './pages/admin/AdminApplications';
import VerifyCertificate from './pages/public/VerifyCertificate'; // Public
import CitizenCertificates from './pages/citizen/Certificates';
import AdminCertificates from './pages/admin/Certificates';
import TaxRates from './pages/admin/TaxRates';
import TaxDashboard from './pages/admin/TaxDashboard';
import TaxPayments from './pages/citizen/TaxPayments';
import TaxCollection from './pages/staff/TaxCollection';
import StaffTasks from './pages/staff/StaffTasks';
import AdminStaffTasks from './pages/admin/StaffTasks';
import AdminReports from './pages/admin/Reports';
import StaffReports from './pages/staff/StaffReports';

const ProtectedRoute = ({ children, allowedRoles }) => {
    const { user, loading } = useAuth();
    if (loading) return <div>Loading...</div>;

    if (!user) return <Navigate to="/" />;

    // If allowedRoles is defined, check if user has one of them
    if (allowedRoles && !allowedRoles.includes(user.role) && !user.isAdmin) {
        // Fallback: redirects to their appropriate dashboard if they try to access unauthorized page
        if (user.role === 'citizen') return <Navigate to="/dashboard" />;
        if (user.role === 'staff') return <Navigate to="/staff/dashboard" />;
        if (user.role === 'admin' || user.isAdmin) return <Navigate to="/admin/dashboard" />;
        return <Navigate to="/" />;
    }

    return children;
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="app-container">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/home" element={<Home />} />
                        <Route path="/members" element={<Members />} />
                        <Route path="/village-info" element={<VillageInfo />} />
                        <Route path="/awards" element={<Awards />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/contact" element={<Contact />} />

                        {/* Auth Routes */}
                        <Route path="/" element={<Login />} />
                        <Route path="/register" element={<RegisterCitizen />} />
                        <Route path="/verify-otp" element={<OtpVerification />} />

                        {/* Citizen Routes */}
                        <Route path="/dashboard" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <CitizenDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/profile" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <Profile />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/family" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <Family />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/property" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <Property />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/documents" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <Documents />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/apply" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <Apply />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/applications" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <MyApplications />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/applications/:id" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <ApplicationDetail />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/certificates" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <CitizenCertificates />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/taxes" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <TaxPayments />
                            </ProtectedRoute>
                        } />
                        <Route path="/citizen/taxes" element={
                            <ProtectedRoute allowedRoles={['citizen']}>
                                <TaxPayments />
                            </ProtectedRoute>
                        } />

                        {/* Staff Routes */}
                        <Route path="/staff/dashboard" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <StaffDashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/staff/applications" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <StaffApplications />
                            </ProtectedRoute>
                        } />
                        <Route path="/staff/applications/:id" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <ApplicationDetail />
                            </ProtectedRoute>
                        } />
                        <Route path="/staff/taxes" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <TaxCollection />
                            </ProtectedRoute>
                        } />
                        <Route path="/staff/tasks" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <StaffTasks />
                            </ProtectedRoute>
                        } />
                        <Route path="/staff/reports" element={
                            <ProtectedRoute allowedRoles={['staff']}>
                                <StaffReports />
                            </ProtectedRoute>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <AdminLayout />
                            </ProtectedRoute>
                        }>
                            <Route path="dashboard" element={<Dashboard />} />
                            <Route path="applications" element={<AdminApplications />} />
                            <Route path="applications/:id" element={<ApplicationDetail />} />
                            <Route path="members" element={<ManageMembers />} />
                            <Route path="documents" element={<ManageDocuments />} />
                            <Route path="events" element={<ManageEvents />} />
                            <Route path="taxes" element={<TaxDashboard />} />
                            <Route path="taxes/rates" element={<TaxRates />} />
                            <Route path="staff-tasks" element={<AdminStaffTasks />} />
                            <Route path="reports" element={<AdminReports />} />
                            <Route path="awards" element={<ManageAwards />} />
                            <Route path="gallery" element={<ManageGallery />} />
                            <Route path="phonenumbers" element={<ManagePhoneNumbers />} />
                            <Route path="contacts" element={<ManageContacts />} />
                            <Route path="certificates" element={<AdminCertificates />} />
                        </Route>

                        {/* Public Route */}
                        <Route path="/verify/:certificateNumber" element={<VerifyCertificate />} />

                    </Routes>
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
