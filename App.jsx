import { useState, useEffect } from 'react';
import { api } from './api.js';
import { Landing, Auth } from './pages/Public.jsx';
import { Dashboard } from './pages/Dashboard.jsx';
import { Workouts, BMI, Calories, Water } from './pages/Track.jsx';
import { Progress, Profile } from './pages/Progress.jsx';

const NAV=[['dashboard','🏠','Dashboard'],['workouts','💪','Workouts'],['bmi','🧮','BMI Calculator'],['calories','🍎','Calories'],['water','💧','Water'],['progress','📈','Progress'],['profile','👤','My Profile']];
const PAGES={dashboard:Dashboard,workouts:Workouts,bmi:BMI,calories:Calories,water:Water,progress:Progress,profile:Profile};

export default function App(){
 const [u,setU]=useState(null),[ready,setReady]=useState(false),[pg,setPg]=useState('home');
 const [theme,setTheme]=useState(()=>{let t=null;try{t=localStorage.getItem('fp-theme')}catch{}return t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')});
 useEffect(()=>{document.documentElement.dataset.theme=theme;try{localStorage.setItem('fp-theme',theme)}catch{}},[theme]);
 const toggle=<button className="icon" aria-label="Toggle theme" onClick={()=>setTheme(theme==='dark'?'light':'dark')}>{theme==='dark'?'☀️':'🌙'}</button>;
 const act=async(a,d={})=>{const r=await api(a,d);if(r.state)setU(r.state);return r};
 useEffect(()=>{api('me').then(r=>{setU(r.state||null);setReady(true)})},[]);
 const onAuth=s=>{setU(s);setPg('dashboard')},go=p=>setPg(p),logout=()=>api('logout').then(()=>{setU(null);setPg('home')});
 if(!ready)return <div className="shell mu">Loading…</div>;
 if(!u) return <div className="shell"><div className="top"><b style={{fontSize:22,color:'var(--pri)'}}>💜 FitPulse</b>
  <div className="row">{toggle}<button className="btn o s" onClick={()=>setPg('login')}>Log in</button><button className="btn s" onClick={()=>setPg('register')}>Register</button></div></div>
  {pg==='login'||pg==='register'?<Auth mode={pg} onAuth={onAuth} go={setPg}/>:<Landing go={setPg}/>}</div>;
 const Page=PAGES[pg]||Dashboard;
 return <div className="layout"><aside className="side"><div className="brand">💜 FitPulse</div>
  {NAV.map(n=><button key={n[0]} className={'item '+(pg===n[0]?'on':'')} onClick={()=>go(n[0])}><span>{n[1]}</span>{n[2]}</button>)}
  <button className="item out" onClick={logout}><span>🚪</span>Log out</button></aside>
  <div className="shell"><div className="top"><div className="row"><div className="avatar">{u.name[0]}</div><div><small>Good morning,</small><h1 style={{fontSize:21}}>{u.name.split(' ')[0]} 👋</h1></div></div>{toggle}</div>
  <Page key={pg} u={u} act={act} go={go}/></div></div>;
}
