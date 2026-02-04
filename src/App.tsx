import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Galaxy from './pages/Galaxy';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';
import Reviews from './pages/Reviews';
import NotFound from './pages/NotFound';
import CreateStar from './pages/CreateStar';
import Together from './pages/Together';
import Help from './pages/Help';
import AppLayout from './components/layout/AppLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Pages - with AppLayout */}
        <Route element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/reviews" element={<Reviews />} />
        </Route>

        {/* Auth Pages - no layout */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Pages - with AppLayout */}
        <Route element={<AppLayout />}>
          <Route
            path="/galaxy"
            element={
              <ProtectedRoute>
                <Galaxy />
              </ProtectedRoute>
            }
          />
          <Route
            path="/create"
            element={
              <ProtectedRoute>
                <CreateStar />
              </ProtectedRoute>
            }
          />
          <Route
            path="/together"
            element={
              <ProtectedRoute>
                <Together />
              </ProtectedRoute>
            }
          />
          <Route
            path="/help"
            element={
              <ProtectedRoute>
                <Help />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* 404 Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
