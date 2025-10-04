import React, { createContext, useState, useEffect } from 'react'
import { api } from '../services/api'


export const AuthContext = createContext()


export function AuthProvider({children}){
const [user, setUser] = useState(null)
const [company, setCompany] = useState(null)


useEffect(()=>{
// auto login if stored
const raw = JSON.parse(localStorage.getItem('demo_session')||'null')
if(raw){ setUser(raw.user); setCompany(raw.company) }
},[])


const signup = async ({companyName,email,role})=>{
const {company,user} = await api.signup({companyName,email,role})
localStorage.setItem('demo_session', JSON.stringify({user,company}))
setUser(user); setCompany(company)
return {user,company}
}
const login = async ({email})=>{
const res = await api.login({email})
if(res){ localStorage.setItem('demo_session', JSON.stringify(res)); setUser(res.user); setCompany(res.company)}
return res
}
const logout = ()=>{ localStorage.removeItem('demo_session'); setUser(null); setCompany(null) }


return (
<AuthContext.Provider value={{user,company,signup,login,logout}}>
{children}
</AuthContext.Provider>
)
}