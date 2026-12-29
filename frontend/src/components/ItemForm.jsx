import { useState } from 'react';
const categories = ['Electronics', 'ID Card', 'Books', 'Bags', 'Accessories', 'Other'];
export default function ItemForm({ initial = {}, onSubmit, submitLabel = 'Publish report' }) {
  const [form, setForm] = useState({ itemName: initial.itemName || '', description: initial.description || '', reportType: initial.reportType || 'Lost', category: initial.category || 'Electronics', location: initial.location || '', reportDate: initial.reportDate ? new Date(initial.reportDate).toISOString().slice(0,10) : new Date().toISOString().slice(0,10), studentName: initial.studentName || '', rollNumber: initial.rollNumber || '', contactEmail: initial.contactEmail || '' });
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  return <form className="item-form" onSubmit={e => { e.preventDefault(); onSubmit(form); }}>
    <div className="form-grid"><label>Report type<select name="reportType" value={form.reportType} onChange={change}><option>Lost</option><option>Found</option></select></label><label>Category<select name="category" value={form.category} onChange={change}>{categories.map(c => <option key={c}>{c}</option>)}</select></label>
    <label className="full">Item name<input required maxLength="120" name="itemName" placeholder="e.g. Navy blue water bottle" value={form.itemName} onChange={change}/></label>
    <label className="full">Description<textarea required name="description" maxLength="2000" rows="3" placeholder="Add details that will help identify the item" value={form.description} onChange={change}/></label>
    <label>Location<input required name="location" value={form.location} onChange={change} placeholder="Library, 2nd floor"/></label><label>Date<input required type="date" name="reportDate" value={form.reportDate} onChange={change}/></label>
    <label>Your name<input required name="studentName" value={form.studentName} onChange={change}/></label><label>Roll number<input required name="rollNumber" value={form.rollNumber} onChange={change}/></label>
    <label className="full">Contact email<input required type="email" name="contactEmail" value={form.contactEmail} onChange={change}/></label></div>
    <button className="button button-dark" type="submit">{submitLabel} <span>↗</span></button>
  </form>;
}
