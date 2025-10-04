export const api = {
// auth: create admin/company on first signup
signup: async ({companyName, email, role}) => {
// create in localStorage
const company = { id: 'cmp_' + Date.now(), name: companyName || 'Acme Corp', currency: 'USD' }
const admin = { id: 'u_' + Date.now(), name: email.split('@')[0], email, role: role || 'admin', companyId: company.id }
localStorage.setItem('demo_company', JSON.stringify(company))
const users = [admin]
localStorage.setItem('demo_users', JSON.stringify(users))
localStorage.setItem('demo_expenses', JSON.stringify([]))
return { company, user: admin }
},
login: async ({email}) => {
const users = JSON.parse(localStorage.getItem('demo_users')||'[]')
let user = users.find(u=>u.email===email)
if(!user) return null
const company = JSON.parse(localStorage.getItem('demo_company'))
return { user, company }
},
getUsers: async ()=> JSON.parse(localStorage.getItem('demo_users')||'[]'),
saveUser: async (user)=>{
const users = JSON.parse(localStorage.getItem('demo_users')||'[]')
const idx = users.findIndex(u=>u.id===user.id)
if(idx>=0) users[idx]=user; else users.push(user)
localStorage.setItem('demo_users', JSON.stringify(users))
return user
},
submitExpense: async (expense) => {
const arr = JSON.parse(localStorage.getItem('demo_expenses')||'[]')
expense.id = 'exp_' + Date.now()
expense.status = 'pending'
expense.history = [{action:'submitted', by:expense.createdBy, at: new Date().toISOString()}]
arr.push(expense)
localStorage.setItem('demo_expenses', JSON.stringify(arr))
return expense
},
getExpenses: async ()=> JSON.parse(localStorage.getItem('demo_expenses')||'[]'),
updateExpense: async (exp)=>{
const arr = JSON.parse(localStorage.getItem('demo_expenses')||'[]')
const idx = arr.findIndex(e=>e.id===exp.id)
if(idx>=0) arr[idx]=exp
localStorage.setItem('demo_expenses', JSON.stringify(arr))
return exp
},
getExchangeRates: async (base='USD')=>{
try{
const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${base}`)
if(!res.ok) throw new Error('no rates')
const json = await res.json()
return json.rates
}catch(e){
// fallback mocked rates
return { USD:1, INR:83.5, EUR:0.92 }
}
}
}