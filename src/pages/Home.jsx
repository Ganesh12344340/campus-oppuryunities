import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Bell, Copy, ArrowRight, Sparkles, AlertCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProfileCard from '../components/ProfileCard'
import OpportunityCard from '../components/OpportunityCard'
import DeadlineList from '../components/DeadlineList'
import PipelineBar from '../components/PipelineBar'
import { daysLeft,isClosed,reminderDue } from '../utils/dates'
import { rankOpportunities } from '../utils/scoring'

export default function Home() {
  const { opportunities,tracked,profile,saveOpportunity,updateTracked,dismissed,dismiss,notify } = useApp()
  const [selected,setSelected] = useState(null)
  const navigate = useNavigate()
  const recommended = useMemo(()=>rankOpportunities(opportunities.filter(x=>!isClosed(x)),profile).slice(0,3),[opportunities,profile])
  const attention = opportunities.filter(item=>{
    const t=tracked[item.id]
    if(!t||!['Saved','Preparing'].includes(t.status)||dismissed.includes(item.id))return false
    return (daysLeft(item.deadline)>=0&&daysLeft(item.deadline)<=7)||reminderDue(item,t)||isClosed(item)
  })
  const deadlines = opportunities.filter(item=>tracked[item.id]&&!isClosed(item)).sort((a,b)=>a.deadline.localeCompare(b.deadline)).slice(0,5)
  const copyDeadlines = async()=>{
    const text=deadlines.map(x=>`${x.title} — ${x.org} — ${new Date(`${x.deadline}T00:00:00`).toLocaleDateString('en-IN')}`).join('\n')
    try{await navigator.clipboard.writeText(text||'No upcoming deadlines');notify('Your deadlines copied to clipboard')}catch{notify('Clipboard access is unavailable in this browser')}
  }
  const profileIncomplete=!profile.year||!profile.interests.length
  return <div className="page-shell">
    <div className="welcome-row"><div><span className="eyebrow blue">YOUR STUDENT DASHBOARD</span><h1>Good to see you, {profile.name==='Your name'?'there':profile.name.split(' ')[0]}.</h1><p>Stay ahead of deadlines. Make your next opportunity count.</p></div><button className="outline-button" onClick={()=>navigate('/discover')}>Explore opportunities <ArrowRight size={16}/></button></div>
    <div className="home-grid">
      <div className="home-left"><ProfileCard/>
        <div className="panel quick-panel"><h3>Make your profile work for you</h3><p>Keep your year and interests updated to get more relevant opportunities.</p><button className="text-link" onClick={()=>document.querySelector('.profile-card .subtle-button')?.click()}>Update profile <ArrowRight size={15}/></button></div>
      </div>
      <main className="home-main">
        {profileIncomplete&&<div className="prompt-card"><Sparkles/><div><strong>Personalise your opportunity feed</strong><p>Add your study year and interests so recommendations can match your goals.</p></div><button onClick={()=>document.querySelector('.profile-card .subtle-button')?.click()}>Complete profile</button></div>}
        <section className="content-section"><div className="section-title"><div><h2>Needs your attention</h2><p>Deadlines and reminders that deserve a look</p></div><span className="count-badge">{attention.length}</span></div>
          {attention.length?attention.map(item=><div className="attention-item" key={item.id}><div className="attention-icon"><Bell size={17}/></div><div className="attention-copy"><strong>{item.title}</strong><span>{isClosed(item)?'Closed before you applied':`${daysLeft(item.deadline)} days left · ${item.org}`}</span></div>{isClosed(item)?<button className="text-button" onClick={()=>dismiss(item.id)}>Dismiss</button>:<button className="primary-button small" onClick={()=>updateTracked(item.id,{status:'Applied'})}>Mark applied</button>}</div>):<div className="panel empty-state">You're all caught up. Save opportunities and set reminders to see what needs attention.</div>}
        </section>
        <section className="content-section"><div className="section-title"><div><h2>Recommended for you</h2><p>Ranked using your interests and study year</p></div><button className="text-link" onClick={()=>navigate('/discover')}>See all <ArrowRight size={15}/></button></div>
          <div className="recommend-list">{recommended.map(item=><OpportunityCard key={item.id} item={item} tracked={tracked[item.id]} onSelect={()=>navigate('/discover',{state:{selectedId:item.id}})} onSave={saveOpportunity} compact/>)}</div>
        </section>
      </main>
      <aside className="home-right">
        <section className="panel side-panel"><div className="section-title"><div><h2>Upcoming deadlines</h2><p>Your saved opportunities</p></div><CalendarIcon/></div><DeadlineList items={deadlines} onSelect={item=>navigate('/discover',{state:{selectedId:item.id}})}/><button className="outline-button full" onClick={copyDeadlines}><Copy size={15}/> Copy my deadlines</button></section>
        <section className="panel side-panel"><div className="section-title"><div><h2>My pipeline</h2><p>Track your progress</p></div></div><PipelineBar tracked={tracked}/><button className="text-link" onClick={()=>navigate('/tracker')}>Open tracker <ArrowRight size={15}/></button></section>
      </aside>
    </div>
  </div>
}
function CalendarIcon(){return <span className="section-icon"><AlertCircle size={17}/></span>}
