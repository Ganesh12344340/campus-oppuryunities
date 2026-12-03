import React, { createContext, useContext, useMemo, useState } from 'react'
import { seedOpportunities } from '../data/opportunities'
import { useLocalStorage } from '../hooks/useLocalStorage'

const AppContext = createContext(null)
const initialProfile = { name:'Your name', year:'', interests:[] }

export function AppProvider({ children }) {
  const [profile, setProfile] = useLocalStorage('coh-profile', initialProfile)
  const [tracked, setTracked] = useLocalStorage('coh-tracked', {})
  const [custom, setCustom] = useLocalStorage('coh-custom', [])
  const [dismissed, setDismissed] = useLocalStorage('coh-dismissed', [])
  const [theme, setTheme] = useLocalStorage('coh-theme', 'system')
  const [toast, setToast] = useState('')
  const opportunities = useMemo(() => [...custom, ...seedOpportunities], [custom])

  const notify = (message) => { setToast(message); window.setTimeout(() => setToast(''), 2600) }
  const saveOpportunity = (id) => {
    setTracked(prev => ({ ...prev, [id]: prev[id] || { status:'Saved', notes:'', remind:'none', docs:{} } }))
    notify('Saved to your tracker')
  }
  const updateTracked = (id, patch) => setTracked(prev => ({
    ...prev, [id]: { status:'Saved', notes:'', remind:'none', docs:{}, ...prev[id], ...patch }
  }))
  const addOpportunity = (item) => {
    setCustom(prev => [item, ...prev])
    setTracked(prev => ({ ...prev, [item.id]: { status:'Saved', notes:'', remind:'none', docs:{} } }))
    notify('Opportunity added and saved to your tracker')
  }
  const deleteCustom = (id) => {
    setCustom(prev => prev.filter(item => item.id !== id))
    setTracked(prev => { const next = { ...prev }; delete next[id]; return next })
    notify('Custom opportunity deleted')
  }
  const dismiss = (id) => setDismissed(prev => [...prev, id])

  return <AppContext.Provider value={{ profile,setProfile,tracked,setTracked,custom,opportunities,saveOpportunity,updateTracked,addOpportunity,deleteCustom,dismissed,dismiss,theme,setTheme,toast,notify }}>
    {children}
  </AppContext.Provider>
}
export const useApp = () => useContext(AppContext)
