import { Routes, Route } from 'react-router'
import Home from './components/Home'
import Login from './components/Login'
import './App.css'
import Preg from './components/Preg'
import Dashboard from './components/Dashboard'
import CalendarPage from './components/Calendar'
import Profile from './components/Profile'
import Hospsignup from './components/Hospitalsignup' 
import Signupmain from './components/Signupmain'
import Signupuser from './components/Signupuser'
import Notes from './components/Notes'
import Chatbot from './components/Chatbot'
import AdminDashboard from './components/AdminDashboard'
import Resources from './components/Resources'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signupmain/>}/>
      <Route path="/chatbot" element={<Chatbot />} />
      <Route path='/preg' element={<Preg/>}></Route>
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="calendar" element={<CalendarPage />} />
        <Route path="notes" element={<Notes />} />
       </Route>
       <Route path="/signup/hospital" element={<Hospsignup/>}/>
       <Route path="/profile" element={<Profile/>}/>
       <Route path='/cc' element={<Signupuser/>}/>
      <Route path="/resources" element={<Resources/>}/>

       <Route path='/signup/user' element={<Signupuser/>}/>
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>

  )
}

export default App
