import React, { useContext } from 'react'
import { AuthContext } from '../context/AuthContext'
import SubmitExpense from './Employee/SubmitExpense'
import History from './Employee/History'
import PendingApprovals from './Manager/PendingApprovals'
import UsersAdmin from './Admin/UsersAdmin'
import WorkflowAdmin from './Admin/WorkflowAdmin'


export default function Dashboard(){
const {user} = useContext(AuthContext)


return (
<div className="container">
<div style={{display:'grid',gridTemplateColumns:'1fr 320px',gap:16}}>
<div>
{user.role==='employee' && (
<>
<SubmitExpense />
<div style={{height:12}} />
<History />
</>
)}
{user.role==='manager' && (
<>
<PendingApprovals />
</>
)}
{user.role==='admin' && (
<>
<SubmitExpense />
<div style={{height:12}} />
<PendingApprovals />
</>
)}
</div>
<div>
{user.role==='admin' && (
<div>
<UsersAdmin />
<div style={{height:12}} />
<WorkflowAdmin />
</div>
)}
</div>
</div>
</div>
)
}