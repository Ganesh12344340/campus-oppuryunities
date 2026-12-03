import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Compass, ClipboardList, Plus, Search, Sun, Moon, Monitor } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Navbar({ search, setSearch }) {
  const { theme, setTheme } = useApp()
  const navigate = useNavigate()
  return <header className="topbar">
    <div className="nav-inner">
      <NavLink to="/" className="brand"><span className="brand-mark">CO</span><span className="brand-name">Campus<span>Opportunity Hub</span></span></NavLink>
      <label className="global-search"><Search size={17}/><input aria-label="Search opportunities" placeholder="Search opportunities, skills, organisations..." value={search} onChange={e=>{setSearch(e.target.value); if(e.target.value) navigate('/discover')}} /></label>
      <nav className="nav-links" aria-label="Main navigation">
        <NavLink to="/" end><Home/><span>Home</span></NavLink>
        <NavLink to="/discover"><Compass/><span>Discover</span></NavLink>
        <NavLink to="/tracker"><ClipboardList/><span>My Tracker</span></NavLink>
        <NavLink to="/add"><Plus/><span>Add</span></NavLink>
      </nav>
      <div className="theme-switch" aria-label="Theme">
        <button title="Light theme" className={theme==='light'?'active':''} onClick={()=>setTheme('light')}><Sun size={16}/></button>
        <button title="Dark theme" className={theme==='dark'?'active':''} onClick={()=>setTheme('dark')}><Moon size={16}/></button>
        <button title="System theme" className={theme==='system'?'active':''} onClick={()=>setTheme('system')}><Monitor size={16}/></button>
      </div>
    </div>
  </header>
}
