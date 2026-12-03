import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { TYPES } from './FilterBar'

const blank = { title:'',org:'',type:'Internship',deadline:'',reward:'Not specified',years:[2,3,4],tags:'',desc:'',mode:'Online',branches:'All branches',cgpa:'' }
export default function AddOpportunityForm() {
  const [form,setForm] = useState(blank)
  const { addOpportunity } = useApp()
  const change = (key,value)=>setForm(p=>({...p,[key]:value}))
  const toggleYear = (year)=>change('years',form.years.includes(year)?form.years.filter(x=>x!==year):[...form.years,year])
  const submit = (e) => {
    e.preventDefault()
    if(!form.years.length)return
    addOpportunity({...form,id:`custom-${Date.now()}`,tags:form.tags.split(',').map(x=>x.trim()).filter(Boolean),cgpa:Number(form.cgpa)||0,docs:['Resume','Academic marksheets'],custom:true})
    setForm(blank)
  }
  return <form className="panel add-form" onSubmit={submit}>
    <div className="section-heading"><div><span className="section-icon"><PlusCircle/></span><div><h2>Add an opportunity</h2><p>Bring useful listings from notice boards, WhatsApp groups or other websites into one place.</p></div></div></div>
    <div className="form-grid">
      <label className="span-2">Opportunity title *<input required value={form.title} onChange={e=>change('title',e.target.value)} placeholder="e.g. Data Science Intern"/></label>
      <label>Organiser *<input required value={form.org} onChange={e=>change('org',e.target.value)} placeholder="Company or organisation"/></label>
      <label>Type<select value={form.type} onChange={e=>change('type',e.target.value)}>{TYPES.map(t=><option key={t}>{t}</option>)}</select></label>
      <label>Application deadline *<input required type="date" min={new Date().toISOString().slice(0,10)} value={form.deadline} onChange={e=>change('deadline',e.target.value)}/></label>
      <label>Reward / stipend<input value={form.reward} onChange={e=>change('reward',e.target.value)} placeholder="e.g. ₹15,000/month"/></label>
      <label>Mode<select value={form.mode} onChange={e=>change('mode',e.target.value)}><option>Online</option><option>On campus</option><option>Hybrid</option></select></label>
      <label>Minimum CGPA<input type="number" min="0" max="10" step=".1" value={form.cgpa} onChange={e=>change('cgpa',e.target.value)} placeholder="Optional"/></label>
      <label className="span-2">Eligible branches<input value={form.branches} onChange={e=>change('branches',e.target.value)} placeholder="e.g. CSE, IT, AI & DS"/></label>
      <div className="span-2"><span className="field-label">Eligible years *</span><div className="year-options">{[1,2,3,4].map(y=><label key={y}><input type="checkbox" checked={form.years.includes(y)} onChange={()=>toggleYear(y)}/> Year {y}</label>)}</div></div>
      <label className="span-2">Topics / skills (comma separated)<input value={form.tags} onChange={e=>change('tags',e.target.value)} placeholder="Data Science, Python, Machine Learning"/></label>
      <label className="span-2">Description *<textarea required rows="5" value={form.desc} onChange={e=>change('desc',e.target.value)} placeholder="Describe the opportunity, requirements and how to apply..."/></label>
    </div>
    <div className="form-footer"><p>Custom listings are stored only in this browser.</p><button className="primary-button" type="submit" disabled={!form.years.length}>Add and track opportunity</button></div>
  </form>
}
