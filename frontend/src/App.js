import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './Pages/Home';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Verify from './Pages/Verify';
import Profile from './Pages/Profile';
import PrivateRoute from './PrivateRoute';
import Profilefriend from './Pages/Profilefriend';
import Message from './Pages/Message';
import Reels from './Pages/Reels';
import Search from './Pages/Search';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/verify/:username" element={<Verify />} />
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/profilefriend/:userId" element={<PrivateRoute><Profilefriend /></PrivateRoute>} />
        <Route path="/Message" element={<PrivateRoute><Message /></PrivateRoute>} />
        <Route path="/Reels" element={<PrivateRoute><Reels /></PrivateRoute>} />
        <Route path="/search" element={<PrivateRoute><Search /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
