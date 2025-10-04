import React from 'react'


export default function OCRUploader({onParsed}){
// For demo we will "mock" OCR by reading filename or content and extracting numbers
const handle = async (e)=>{
const f = e.target.files[0]
if(!f) return
const text = f.name // naive
// try to find an amount in filename
const m = text.match(/(\d+[.,]?\d{0,2})/)
const amount = m ? parseFloat(m[0].replace(',','.')) : 0
const parsed = { amount: amount || 0, date: new Date().toISOString().slice(0,10), description: `Auto from ${f.name}` }
onParsed(parsed)
}
return (
<div>
<label className="small">Upload receipt (demo OCR will try read amount from filename)</label>
<input className="input" type="file" accept="image/*" onChange={handle} />
</div>
)
}