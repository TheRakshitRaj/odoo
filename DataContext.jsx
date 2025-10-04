import React, { createContext, useState, useEffect, useContext } from 'react'
import { api } from '../services/api'
import { AuthContext } from './AuthContext'


export const DataContext = createContext()


export function DataProvider({children}){
const {user} = useContext(AuthContext)
const [users, setUsers] = useState([])
const [expenses, setExpenses] = useState([])
const [rates, setRates] = useState({USD:1})
const [workflow, setWorkflow] = useState({sequence:['manager','finance'], rules: {percent:60, specialApproverRole:'cfo', hybrid:false}})


useEffect(()=>{ loadAll() },[])


async function loadAll(){
setUsers(await api.getUsers())
setExpenses(await api.getExpenses())
setRates(await api.getExchangeRates('USD'))
}
const createUser = async (u)=>{ const saved=await api.saveUser(u); setUsers(await api.getUsers()); return saved }
const submitExpense = async (exp)=>{ const saved=await api.submitExpense(exp); setExpenses(await api.getExpenses()); return saved }
const updateExpense = async (exp)=>{ const saved=await api.updateExpense(exp); setExpenses(await api.getExpenses()); return saved }


return (
<DataContext.Provider value={{users,expenses,rates,workflow,setWorkflow,createUser,submitExpense,updateExpense}}>
{children}
</DataContext.Provider>
)
}