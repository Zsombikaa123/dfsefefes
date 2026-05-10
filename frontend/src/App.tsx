import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Subscribe from './pages/Subscribe';
import Browse from './pages/Browse';
import Watch from './pages/Watch';
import { useAuth } from './context/AuthContext';

function Protected({ children }: { children: JSX.Element }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/subscribe"
            element={
              <Protected>
                <Subscribe />
              </Protected>
            }
          />
          <Route path="/browse/:category" element={<Browse />} />
          <Route path="/watch/:mediaType/:id" element={<Watch />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="bg-ps-surface text-ps-muted text-sm text-center py-6 mt-12">
        Prime Slash &copy; {new Date().getFullYear()} - Learning project. Data from TMDB.
      </footer>
    </div>
  );
}
