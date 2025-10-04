import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'


export default function NavBar(){
const {user,logout,company} = useContext(AuthContext)
return (
<div className="nav card">
<div style={{flex:1}}>
<strong>{company?.name || 'ExpenseDemo'}</strong>
<div className="small">Currency: {company?.currency || 'USD'}</div>
</div>
{user ? (
<div style={{display:'flex',gap:8,alignItems:'center'}}>
<div className="small">{user.name} • {user.role}</div>
<button className="btn-muted" onClick={logout}>Logout</button>
</div>
) : null}
</div>
)
}


/* ------------------------- src/components/ExpenseCard.jsx ------------------------- */
import React from 'react'
export default function ExpenseCard({exp, onAction}){
return (
<div className="card" style={{marginBottom:10}}>
<div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
<div>
<div><strong>{exp.category}</strong> — {exp.description}</div>
<div className="small">{new Date(exp.date).toLocaleDateString()} • {exp.currency} {exp.amount} • Submitted by {exp.createdByName}</div>
</div>
<div style={{textAlign:'right'}}>
<div className={"badge " + (exp.status==='pending'? 'status-pending': exp.status==='approved'? 'status-approved':'status-rejected')}>{exp.status}</div>
{onAction ? <div style={{marginTop:8}}>{onAction(exp)}</div> : null}
</div>
</div>
</div>
)
}