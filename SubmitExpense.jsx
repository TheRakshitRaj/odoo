import React, { useContext, useState } from 'react'

const converted = (()=>{
try{ const rate = rates[company.currency] || 1; const base = rates[form.currency] || 1; return ((form.amount/base)*rate).toFixed(2)}catch(e){return '—'}
})()


return (
<div className="card">
<h3>Submit Expense</h3>
<div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
<div>
<label className="small">Amount</label>
<input className="input" value={form.amount} onChange={e=>setForm({...form,amount:e.target.value})} />
</div>
<div>
<label className="small">Currency</label>
<input className="input" value={form.currency} onChange={e=>setForm({...form,currency:e.target.value})} />
</div>
<div>
<label className="small">Category</label>
<select className="input" value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
<option>Travel</option>
<option>Meals</option>
<option>Office</option>
<option>Other</option>
</select>
</div>
<div>
<label className="small">Date</label>
<input className="input" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})} />
</div>
<div style={{gridColumn:'1/3'}}>
<label className="small">Description</label>
<textarea className="input" rows={3} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} />
</div>
<div style={{gridColumn:'1/3'}}>
<OCRUploader onParsed={onOCR} />
</div>
</div>
<div style={{marginTop:10}}>
<div className="small">Approx in company currency ({company.currency}): {converted}</div>
<div style={{marginTop:8}}>
<button className="btn" onClick={handle}>Submit</button>
</div>
{msg && <div className="small">{msg}</div>}
</div>
</div>
)
