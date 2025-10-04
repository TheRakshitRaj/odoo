import React, { useState, useContext } from 'react'
import { DataContext } from '../../context/DataContext'
import { AuthContext } from '../../context/AuthContext'


export default function UsersAdmin(){
const {users,createUser} = useContext(DataContext)
const {company} = useContext(AuthContext)
const [form,setForm] = useState({name:'',email:'',role:'employee'})
const add = async ()=>{ await createUser({...form, companyId: company.id, id: 'u_'+Date.now()}); setForm({name:'',email:'',role:'employee'}) }
return (
<div>
<h3>Users</h3>
<div className="card">
<div style={{display:'flex',gap:8}}>
<input className="input" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
<input className="input" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
<select className="input" value={form.role} onChange={e=>setForm({...form,role:e.target.value})}><option>employee</option><option>manager</option><option>cfo</option></select>
<button className="btn" onClick={add}>Add</button>
</div>
</div>
<div style={{marginTop:10}}>
{users.map(u=> (
<div key={u.id} className="card" style={{marginBottom:8}}>
<div style={{display:'flex',justifyContent:'space-between'}}><div>{u.name} • {u.email}</div><div className="small">{u.role}</div></div>
</div>
))}
</div>
</div>
)
}