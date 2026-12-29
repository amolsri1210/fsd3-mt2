import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';
export default function ReportItem() { const [error,setError]=useState(''); const [saving,setSaving]=useState(false); const navigate=useNavigate(); async function submit(data){setSaving(true);setError('');try{const item=await createItem(data);navigate(`/items/${item._id}`);}catch(e){setError(e.message);}finally{setSaving(false);}} return <section className="page-wrap"><div className="eyebrow">HELP SOMETHING FIND ITS WAY</div><h1 className="page-title">Report an item</h1><p className="page-intro">Share a few details and let the campus community help.</p><div className="form-panel"><ItemForm onSubmit={submit} submitLabel={saving?'Saving…':'Publish report ↗'}/>{error&&<p className="error">{error}</p>}</div></section>; }
