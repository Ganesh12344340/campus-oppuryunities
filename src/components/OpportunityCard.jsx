import { Bookmark, BookmarkCheck, MapPin, Clock3, ArrowUpRight } from 'lucide-react'
import { daysLeft, formatDate, urgency } from '../utils/dates'

export default function OpportunityCard({ item, tracked, onSelect, onSave, compact=false }) {
  const state = urgency(item.deadline)
  const saved = Boolean(tracked)
  return <article className={`opportunity-card ${compact?'compact':''}`} onClick={()=>onSelect?.(item)} tabIndex="0" onKeyDown={e=>{if(e.key==='Enter')onSelect?.(item)}}>
    <div className="card-top">
      <div className="org-logo">{item.org.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase()}</div>
      <div className="card-heading"><span className="eyebrow">{item.org}</span><h3>{item.title}</h3></div>
      <button className="icon-button" aria-label={saved?'Already saved':'Save opportunity'} onClick={e=>{e.stopPropagation();onSave(item.id)}}>{saved?<BookmarkCheck size={19}/>:<Bookmark size={19}/>}</button>
    </div>
    <div className="card-meta"><span className="type-pill">{item.type}</span><span><MapPin size={14}/>{item.mode}</span><span><Clock3 size={14}/>{item.reward}</span></div>
    <p className="card-description">{item.desc}</p>
    <div className="tag-row">{item.tags.slice(0,3).map(tag=><span className="tag" key={tag}>{tag}</span>)}</div>
    <div className="card-footer"><span className={`deadline ${state}`}>{daysLeft(item.deadline)<0?'Closed':daysLeft(item.deadline)===0?'Closes today':`${daysLeft(item.deadline)} days left`} · {formatDate(item.deadline)}</span><span className="view-link">View details <ArrowUpRight size={15}/></span></div>
  </article>
}
