import React, { useContext } from 'react'
import { DataContext } from '../../context/DataContext'
import { AuthContext } from '../../context/AuthContext'
import ExpenseCard from '../../components/ExpenseCard'


export default function History(){
const {expenses} = useContext(DataContext)
const {user} = useContext(AuthContext)
const mine = expenses.filter(e=>e.createdBy===user.id)
return (
<div>
<h3>Your Expenses</h3>
{mine.length===0? <div className="card small">No expenses yet</div> : mine.map(e=> <ExpenseCard key={e.id} exp={e} /> )}
</div>
)
}