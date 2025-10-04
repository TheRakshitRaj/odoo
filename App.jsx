import React, { useContext } from 'react'
import { AuthProvider, AuthContext } from './context/AuthContext'
import { DataProvider } from './context/DataContext'
import NavBar from './components/NavBar'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'


export default function App(){
return (
<AuthProvider>
<DataProvider>
<MainApp />
</DataProvider>
</AuthProvider>
)
}


function MainApp(){
const {user} = useContext(AuthContext)
return (
<div>
<NavBar />
{user ? <Dashboard /> : <Login />}
</div>
)
}