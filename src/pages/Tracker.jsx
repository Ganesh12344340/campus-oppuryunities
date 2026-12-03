import { useMemo,useState } from 'react'
import { Trash2, FileText, ClipboardCheck } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { formatDate,daysLeft,isClosed } from '../utils/dates'

const tabs=['Saved','Preparing','Applied','Awaiting result','Selected','Not selected']
export default function Tracker() {
  const {opportunities,tracked,updateTracked,custom,deleteCustom}=useApp()
  const [tab,setTab]=useState('Saved')
  const items=useMemo(()=>opportunities.filter(item=>tracked[item.id]?.status===tab),[opportunities,tracked,tab])
  return <div className="page-shell tracker-page">
    <div className="page-heading"><div><span className="eyebrow blue">YOUR APPLICATION PIPELINE</span><h1>My tracker</h1><p>A little organisation goes a long way. Keep every application moving.</p></div><div className="tracker-total"><strong>{Object.keys(tracked).length}</strong><span>tracked items</span></div></div>
    <div className="tracker-tabs" role="tablist">{tabs.map(t=><button role="tab" aria-selected={tab===t} className={tab===t?'active':''} key={t} onClick={()=>setTab(t)}>{t}<span>{Object.values(tracked).filter(x=>x.status===t).length}</span></button>)}</div>
    <div className="tracker-list">{items.map(item=>{
      const data=tracked[item.id],docs=item.docs||[]
      return <article className="panel tracker-card" key={item.id}>
        <div className="tracker-card-top"><div className="org-logo">{item.org.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</div><div className="tracker-title"><span className="eyebrow">{item.org}</span><h3>{item.title}</h3><p>{item.type} · Deadline {formatDate(item.deadline)} · <span className={isClosed(item)?'deadline closed':'deadline'}>{isClosed(item)?'Closed':`${daysLeft(item.deadline)} days left`}</span></p></div>
          {item.custom&&<button className="icon-button danger" title="Delete custom listing" onClick={()=>deleteCustom(item.id)}><Trash2 size={17}/></button>}
        </div>
        <div className="tracker-controls"><label>Status<select value={data.status} onChange={e=>updateTracked(item.id,{status:e.target.value})}>{tabs.map(s=><option key={s}>{s}</option>)}</select></label>
          <label>Reminder<select value={data.remind||'none'} onChange={e=>updateTracked(item.id,{remind:e.target.value})}><option value="none">No reminder</option><option value="1">1 day before</option><option value="3">3 days before</option><option value="7">7 days before</option></select></label></div>
        <div className="tracker-docs"><div className="subsection-label"><FileText size={15}/> Document checklist</div><div className="doc-checks">{docs.map((doc,i)=><label key={doc}><input type="checkbox" checked={Boolean(data.docs?.[i])} onChange={e=>updateTracked(item.id,{docs:{...data.docs,[i]:e.target.checked}})}/>{doc}</label>)}</div></div>
        <label className="notes-field">Notes<textarea rows="2" value={data.notes||''} onChange={e=>updateTracked(item.id,{notes:e.target.value})} placeholder="Add your preparation notes, contact details or application reference..."/></label>
      </article>
    })}
    {!items.length&&<div className="panel empty-state"><ClipboardCheck size={30}/><h3>Nothing in {tab.toLowerCase()} yet</h3><p>Save an opportunity from Discover and update its status as you make progress.</p></div>}</div>
  </div>
}
