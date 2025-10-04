import React, { useContext, useState } from 'react'
import { AuthContext } from '../context/AuthContext'


export default function Login(){
const {signup,login} = useContext(AuthContext)
const [email,setEmail] = useState('admin@demo.com')
const [companyName,setCompanyName] = useState('Demo Inc')
const [role,setRole] = useState('admin')
const [isSignup,setIsSignup] = useState(true)


const handle = async ()=>{
if(isSignup){ await signup({companyName,email,role}) }
else { await login({email}) }
}


return (
<div className="container">
<div className="card" style={{maxWidth:600,margin:'0 auto'}}>
<h2>{isSignup? 'Signup & create company' : 'Login'}</h2>
{isSignup && (
<div>
<label className="small">Company name</label>
<input className="input" value={companyName} onChange={e=>setCompanyName(e.target.value)} />
</div>
)}
<div>
<label className="small">Email</label>
<input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
</div>
{isSignup && (
<div>
<label className="small">Role</label>
<select className="input" value={role} onChange={e=>setRole(e.target.value)}>
<option value="admin">Admin</option>
<option value="manager">Manager</option>
<option value="employee">Employee</option>
</select>
</div>
)}
<div style={{marginTop:12,display:'flex',gap:8}}>
<button className="btn" onClick={handle}>{isSignup? 'Signup' : 'Login'}</button>
<button className="btn-muted" onClick={()=>setIsSignup(s=>!s)}>{isSignup? 'Switch to Login' : 'Switch to Signup'}</button>
</div>
</div>
</div>
)
}