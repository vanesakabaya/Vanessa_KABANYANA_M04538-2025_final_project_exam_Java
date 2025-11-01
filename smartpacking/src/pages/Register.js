import React, { useState } from 'react';
import api from '../api/apiClient';


export default function Register(){
const [form, setForm] = useState({ email:'', password:'', fullName:'' });
const handle = async ()=>{
try{
//await api.post('/auth/register', form);
await api.post('/users/register', form);


alert('Registered - please login');
window.location.href = '/login';
}catch(e){ alert(e.response?.data?.error || 'Register failed'); }
};
return (
<div className="min-h-screen flex items-center justify-center bg-gray-50">
<div className="p-6 bg-white rounded shadow max-w-md w-full">
<h2 className="text-xl font-bold mb-4">Create account</h2>

<input className="w-full p-2 border rounded mb-2" placeholder="firstName" value={form.firstName} onChange={e=>setForm({...form, firstName:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="lastName" value={form.lastName} onChange={e=>setForm({...form, lastName:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="phoneNumber" value={form.phoneNumber} onChange={e=>setForm({...form, phoneNumber:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="address" value={form.address} onChange={e=>setForm({...form, address:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="role" value={form.role} onChange={e=>setForm({...form, role:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="username" value={form.username} onChange={e=>setForm({...form, username:e.target.value})} />
<input className="w-full p-2 border rounded mb-2" placeholder="Email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
<input type="password" className="w-full p-2 border rounded mb-4" placeholder="Password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} />
<button onClick={handle} className="w-full bg-green-600 text-white py-2 rounded">Register</button>
</div>
</div>
);
}


      
     
   
     
      