import { X, Bookmark, BookmarkCheck, MapPin, CalendarDays, Wallet, GraduationCap, FileText } from 'lucide-react'
import { daysLeft,formatDate,urgency } from '../utils/dates'
import { useApp } from '../context/AppContext'

export default function DetailPanel({ item,onClose,slide=false }) {
  const { profile,tracked,saveOpportunity } = useApp()
  if(!item)return <aside className="detail-panel detail-empty"><div className="empty-illustration">✦</div><h3>Select an opportunity</h3><p>Choose a listing to review eligibility, requirements and next steps.</p></aside>
  const eligible = !profile.year || item.years.includes(Number(profile.year))
  const saved = Boolean(tracked[item.id])
  return <aside className={`detail-panel ${slide?'slide-panel':''}`} role="region" aria-label="Opportunity details">
    {onClose&&<button className="detail-close" onClick={onClose} aria-label="Close details"><X/></button>}
    <div className="detail-org"><div className="org-logo large">{item.org.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</div><div><span className="eyebrow">{item.org}</span><span className="type-pill">{item.type}</span></div></div>
    <h2>{item.title}</h2><p className="detail-intro">{item.desc}</p>
    <div className="detail-facts">
      <div><MapPin/><span><small>Mode</small><b>{item.mode}</b></span></div>
      <div><CalendarDays/><span><small>Deadline</small><b>{formatDate(item.deadline)} · <em className={`deadline ${urgency(item.deadline)}`}>{daysLeft(item.deadline)<0?'Closed':`${daysLeft(item.deadline)} days left`}</em></b></span></div>
      <div><Wallet/><span><small>Reward / stipend</small><b>{item.reward}</b></span></div>
      <div><GraduationCap/><span><small>Eligible years</small><b>{item.years.map(y=>`Year ${y}`).join(', ')}</b></span></div>
    </div>
    <div className={`eligibility ${eligible?'good':'warning'}`}><strong>{eligible?'You may be eligible':'Check year eligibility'}</strong><p>{profile.year?eligible?`You are in year ${profile.year}, so you can apply based on the year requirement.`:`This opportunity is for ${item.years.map(y=>`year ${y}`).join(', ')}. Your profile is set to year ${profile.year}.`:`This opportunity is open to ${item.years.map(y=>`year ${y}`).join(', ')}. Set your year in your profile to check eligibility.`}</p></div>
    <section className="detail-section"><h3>Eligibility requirements</h3><p><b>Branches:</b> {item.branches}</p><p><b>Minimum CGPA:</b> {item.cgpa?`${item.cgpa} / 10`:'Not specified'}</p></section>
    <section className="detail-section"><h3>Topics and skills</h3><div className="tag-row">{item.tags.map(t=><span className="tag" key={t}>{t}</span>)}</div></section>
    <section className="detail-section"><h3>Keep these ready</h3>{(item.docs||[]).map(d=><div className="doc-line" key={d}><FileText size={15}/>{d}</div>)}</section>
    <button className="primary-button full" onClick={()=>saveOpportunity(item.id)}>{saved?<><BookmarkCheck size={17}/> Saved in your tracker</>:<><Bookmark size={17}/> Save to my tracker</>}</button>
  </aside>
}
