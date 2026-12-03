import { Search, SlidersHorizontal } from 'lucide-react'
export const TYPES = ['Internship','Hackathon','Workshop','Scholarship','Competition','Fellowship']
export default function FilterBar({ filters,setFilters }) {
  const update = (key,value)=>setFilters(p=>({...p,[key]:value}))
  return <section className="filter-panel">
    <div className="filter-heading"><div><SlidersHorizontal size={17}/><b>Refine opportunities</b></div><button className="text-button" onClick={()=>setFilters({type:'All',interest:'All interests',sort:'Best match',yearOnly:false,hideClosed:true})}>Reset</button></div>
    <div className="type-filters"><button className={filters.type==='All'?'filter-pill active':'filter-pill'} onClick={()=>update('type','All')}>All</button>{TYPES.map(t=><button key={t} className={filters.type===t?'filter-pill active':'filter-pill'} onClick={()=>update('type',filters.type===t?'All':t)}>{t}</button>)}</div>
    <div className="filter-controls">
      <label>Interest<select value={filters.interest} onChange={e=>update('interest',e.target.value)}><option>All interests</option>{['Artificial Intelligence','Machine Learning','Data Science','Data Analytics','Web Development','Software Development','Cloud Computing','Cybersecurity','IoT','UI/UX Design','Robotics','Innovation','DevOps','Power BI','Python'].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Sort by<select value={filters.sort} onChange={e=>update('sort',e.target.value)}><option>Best match</option><option>Closing soonest</option><option>A to Z</option></select></label>
    </div>
    <div className="toggle-row"><label><input type="checkbox" checked={filters.yearOnly} onChange={e=>update('yearOnly',e.target.checked)}/> Open to my year</label><label><input type="checkbox" checked={filters.hideClosed} onChange={e=>update('hideClosed',e.target.checked)}/> Hide closed</label></div>
  </section>
}
