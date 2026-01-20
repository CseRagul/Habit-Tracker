import React from 'react'; 
import './App.css';
import { BrowserRouter,Route,Routes  } from 'react-router-dom';
import Signup from './pages/Signup.jsx';
import Login from './pages/Login.jsx';
import Habit from './pages/Habit.jsx';
import PrivateRoute from './components/PrivateRouter.jsx';
import DailyLog from './pages/DailyLog.jsx';
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/habits" element={<PrivateRoute><Habit /></PrivateRoute>} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/dailylog" element={<PrivateRoute><DailyLog /></PrivateRoute>} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
