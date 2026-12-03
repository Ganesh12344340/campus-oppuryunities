import { CalendarDays } from 'lucide-react'
import { daysLeft, formatDate, urgency } from '../utils/dates'
export default function DeadlineList({ items, onSelect }) {
  return <div className="deadline-list">{items.map(item=><button className="deadline-item" key={item.id} onClick={()=>onSelect(item)}>
    <span className={`date-tile ${urgency(item.deadline)}`}><b>{new Date(`${item.deadline}T00:00:00`).getDate()}</b><small>{new Date(`${item.deadline}T00:00:00`).toLocaleDateString('en-IN',{month:'short'})}</small></span>
    <span className="deadline-info"><strong>{item.title}</strong><small>{item.org} · {formatDate(item.deadline)}</small><em className={`deadline ${urgency(item.deadline)}`}>{daysLeft(item.deadline)===0?'Today':`${daysLeft(item.deadline)} days left`}</em></span>
  </button>)}
  {!items.length&&<p className="empty-state">No upcoming deadlines. Save an opportunity to see it here.</p>}</div>
}
