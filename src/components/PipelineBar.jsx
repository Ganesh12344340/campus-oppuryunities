const statuses = ['Saved','Preparing','Applied','Awaiting result','Selected','Not selected']
const colors = ['#9aa7b5','#d69b32','#0a66c2','#7b61a8','#16845b','#c45b5b']
export default function PipelineBar({ tracked }) {
  const counts = statuses.map(s=>Object.values(tracked).filter(x=>x.status===s).length)
  const total = counts.reduce((a,b)=>a+b,0)
  return <div className="pipeline">
    <div className="pipeline-bar">{counts.map((n,i)=>n>0?<span key={statuses[i]} style={{width:`${n/Math.max(total,1)*100}%`,background:colors[i]}}/>:null)}</div>
    <div className="pipeline-legend">{statuses.map((s,i)=><div key={s}><i style={{background:colors[i]}}/><span>{s}</span><b>{counts[i]}</b></div>)}</div>
  </div>
}
