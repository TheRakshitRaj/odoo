import React, { useContext } from 'react'
import { DataContext } from '../../context/DataContext'
import { AuthContext } from '../../context/AuthContext'
import ExpenseCard from '../../components/ExpenseCard'


export default function PendingApprovals(){
const {expenses,updateExpense,workflow,users} = useContext(DataContext)
const {user,company} = useContext(AuthContext)
// For demo: manager sees all pending
const pending = expenses.filter(e=>e.status==='pending')


const doAction = async (exp,action)=>{
const copy = {...exp}
copy.status = action==='approve' ? 'approved' : 'rejected'
copy.history = [...copy.history, {action: copy.status, by:user.id, at:new Date().toISOString()}]
await updateExpense(copy)
}


return (
<div>
<h3>Pending Approvals</h3>
{pending.length===0? <div className="card small">No pending approvals</div> : pending.map(e=> (
<ExpenseCard key={e.id} exp={e} onAction={(exp)=> (
<div style={{display:'flex',gap:8}}>
<button className="btn" onClick={()=>doAction(exp,'approve')}>Approve</button>
<button className="btn-muted" onClick={()=>doAction(exp,'reject')}>Reject</button>
</div>
)} />
))}
</div>
)
}