import { useMemo,useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search } from 'lucide-react'
import { useApp } from '../context/AppContext'
import FilterBar from '../components/FilterBar'
import OpportunityCard from '../components/OpportunityCard'
import DetailPanel from '../components/DetailPanel'
import { isClosed } from '../utils/dates'
import { rankOpportunities } from '../utils/scoring'

const defaults={type:'All',interest:'All interests',sort:'Best match',yearOnly:false,hideClosed:true}
export default function Discover({search}) {
  const {opportunities,tracked,profile,saveOpportunity}=useApp()
  const location=useLocation()
  const [filters,setFilters]=useState(defaults)
  const [selected,setSelected]=useState(null)
  const selectedId=location.state?.selectedId
  const results=useMemo(()=>{
    let list=opportunities.filter(item=>{
      const q=(search||'').toLowerCase()
      const matchesSearch=!q||[item.title,item.org,item.desc,...item.tags].join(' ').toLowerCase().includes(q)
      return matchesSearch&&(filters.type==='All'||item.type===filters.type)&&
        (filters.interest==='All interests'||item.tags.some(t=>t.toLowerCase()===filters.interest.toLowerCase()))&&
        (!filters.yearOnly||!profile.year||item.years.includes(Number(profile.year)))&&(!filters.hideClosed||!isClosed(item))
    })
    if(filters.sort==='Closing soonest')list.sort((a,b)=>a.deadline.localeCompare(b.deadline))
    else if(filters.sort==='A to Z')list.sort((a,b)=>a.title.localeCompare(b.title))
    else list=rankOpportunities(list,profile)
    return list
  },[opportunities,filters,search,profile])
  const active=selected||results.find(x=>x.id===selectedId)||results[0]
  return <div className="page-shell discover-page">
    <div className="page-heading"><div><span className="eyebrow blue">EXPLORE WHAT'S NEXT</span><h1>Discover opportunities</h1><p>Find internships, events and experiences that move you forward.</p></div><div className="result-count">{results.length} opportunities</div></div>
    <FilterBar filters={filters} setFilters={setFilters}/>
    <div className="discover-layout"><section className="results-column"><div className="results-heading"><h2>All opportunities</h2><span>{results.length} results</span></div>
      {results.map(item=><div className={active?.id===item.id?'selectable selected':'selectable'} key={item.id}><OpportunityCard item={item} tracked={tracked[item.id]} onSelect={setSelected} onSave={saveOpportunity}/></div>)}
      {!results.length&&<div className="panel empty-state"><Search size={26}/><h3>No opportunities found</h3><p>Try changing your search or filters.</p><button className="text-link" onClick={()=>setFilters(defaults)}>Clear filters</button></div>}
    </section>
    <div className="desktop-detail"><DetailPanel item={active}/></div></div>
    {selected&&<div className="mobile-sheet-backdrop" onClick={()=>setSelected(null)}><div className="mobile-sheet" onClick={e=>e.stopPropagation()}><DetailPanel item={selected} onClose={()=>setSelected(null)} slide/></div></div>}
  </div>
}
