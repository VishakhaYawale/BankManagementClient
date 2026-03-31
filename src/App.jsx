
import './App.css'
import {Routes,Route} from 'react-router-dom'
import RegisterForm from '../components/Registration/RegisterForm'
import LoginForm from '../components/Login/LoginForm'
import Navigation from '../components/Navigation/Navigation'
import Dashboard from '../components/Dashboard/Dashboard'
import DepositMoney from '../components/Deposit/DepositMoney'
import SendMoney from '../components/SendMoney/SendMoney'
import TransactionHistory from '../components/History/TransactionHistory'
import PrivateRoute from '../components/PrivateRoute/PrivateRoute'
import Profile from '../components/Profile/Profile'

const App=()=> {


  return (
    <>
      <Routes>

        <Route path="/login" element={<LoginForm/>}/>
        <Route path="/register" element={<RegisterForm/>}/>
        
        <Route path='/user' element={<PrivateRoute/>}>
        <Route path="dashboard" element={<Dashboard/>}/>
        <Route path="deposit" element={<DepositMoney/>}/>
        <Route path="send" element={<SendMoney/>}/>
        <Route path="history" element={<TransactionHistory/>}/>
        <Route path="profile" element={<Profile/>}/>

        </Route>

        <Route path="/" element={<LoginForm/>}/>
       
        
      </Routes>
    </>
  )
}

export default App
