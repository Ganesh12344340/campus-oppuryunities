import { useState,useEffect } from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Toast from './components/Toast'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Tracker from './pages/Tracker'
import Add from './pages/Add'
import { useApp } from './context/AppContext'

export default function App(){
  const [search,setSearch]=useState('')
  const {theme}=useApp()
  useEffect(()=>{document.documentElement.dataset.theme=theme},[theme])
  return <><Navbar search={search} setSearch={setSearch}/><Routes>
    <Route path="/" element={<Home/>}/><Route path="/discover" element={<Discover search={search}/>}/><Route path="/tracker" element={<Tracker/>}/><Route path="/add" element={<Add/>}/><Route path="*" element={<Home/>}/>
  </Routes><Toast/></>
}
