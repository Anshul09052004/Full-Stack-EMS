import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login'
import Printpayslips from './Pages/Printpayslips'
import { Toaster } from 'react-hot-toast'
import Layout from './Pages/Layout'
import Dashboard from './Pages/Dashboard'
import Attendance from './Pages/Attendance'
import Leave from './Pages/Leave'
import Payslips from './Pages/Payslips'
import Setting from './Pages/Setting'
import Employee from './Pages/Employee'



function App() {
  return (

    <div>
      <Toaster />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route element={<Layout />} >
          <Route path='/Dashboard' element={<Dashboard />} />
          <Route path='/Attendance' element={<Attendance />} />
          <Route path='/Leave' element={<Leave />} />
          <Route path='/Payslips' element={<Payslips />} />
          <Route path='/Setting' element={<Setting />} />
          <Route path='/Employee' element={<Employee />} />
        </Route>
        <Route path='/print/payslips/:id' element={<Printpayslips />} />
      </Routes>
    </div>
  )
}

export default App
