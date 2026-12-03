import { useState } from 'react'
import { Pencil, Check, X } from 'lucide-react'
import { useApp } from '../context/AppContext'

const interestsList = ['Artificial Intelligence','Machine Learning','Data Science','Data Analytics','Web Development','Software Development','Cloud Computing','Cybersecurity','IoT','UI/UX Design','Robotics','Innovation','DevOps','Power BI','Python']
export default function ProfileCard() {
  const { profile,setProfile,tracked } = useApp()
  const [editing,setEditing] = useState(false)
  const [draft,setDraft] = useState(profile)
  const saved = Object.values(tracked).filter(x=>x.status==='Saved').length
  const applied = Object.values(tracked).filter(x=>['Applied','Awaiting result','Selected','Not selected'].includes(x.status)).length
  const toggle = (interest) => setDraft(p=>({...p,interests:p.interests.includes(interest)?p.interests.filter(x=>x!==interest):[...p.interests,interest]}))
  const save = () => {setProfile(draft);setEditing(false)}
  return <section className="panel profile-card">
    <div className="profile-cover"></div><div className="avatar">{(profile.name||'Y').trim().slice(0,1).toUpperCase()}</div>
    <div className="profile-content">
      <div className="profile-title"><div><h2>{profile.name||'Your name'}</h2><p>{profile.year?`Year ${profile.year} student`:'Add your study year'}</p></div>
        <button className="subtle-button" onClick={()=>{setDraft(profile);setEditing(!editing)}} aria-label="Edit profile"><Pencil size={16}/></button></div>
      {!editing ? <>
        <div className="tag-row profile-tags">{profile.interests.length?profile.interests.slice(0,5).map(x=><span className="tag" key={x}>{x}</span>):<span className="muted">Add interests to personalise recommendations.</span>}</div>
        <div className="profile-stats"><div><strong>{saved}</strong><span>Saved</span></div><div><strong>{applied}</strong><span>Applied</span></div></div>
      </>:<div className="profile-editor">
        <label>Your name<input value={draft.name} onChange={e=>setDraft(p=>({...p,name:e.target.value}))}/></label>
        <label>Year of study<select value={draft.year} onChange={e=>setDraft(p=>({...p,year:e.target.value}))}><option value="">Select year</option>{[1,2,3,4].map(n=><option key={n} value={n}>Year {n}</option>)}</select></label>
        <span className="field-label">Choose your interests</span><div className="chip-picker">{interestsList.map(x=><button key={x} type="button" className={draft.interests.includes(x)?'chip selected':'chip'} onClick={()=>toggle(x)}>{x}</button>)}</div>
        <div className="inline-actions"><button className="primary-button small" onClick={save}><Check size={15}/> Save</button><button className="text-button" onClick={()=>setEditing(false)}><X size={15}/> Cancel</button></div>
      </div>}
    </div>
  </section>
}
