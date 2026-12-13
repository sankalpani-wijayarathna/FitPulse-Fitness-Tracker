import { useState } from 'react';
import { api } from '../api.js';
import { Mascot } from '../ui.jsx';

export function Landing({go}){
 return <><div className="hero"><div><span className="tag">✨ Your wellness companion</span>
  <h1 style={{margin:'14px 0'}}>Move more. Eat smart. <em>Feel great.</em></h1>
  <p className="mu" style={{fontSize:17,marginBottom:22}}>Track workouts, calories, water and weight in one beautiful place, and watch your progress grow every day.</p>
  <div className="row"><button className="btn" onClick={()=>go('login')}>Get started</button><button className="btn o" onClick={()=>go('register')}>Create account</button></div></div>
  <div className="art"><Mascot size={300}/><span className="chip" style={{top:'12%',left:'6%'}}>👟 8,420 steps</span><span className="chip" style={{bottom:'14%',left:'4%'}}>💧 2.1 L water</span><span className="chip" style={{top:'22%',right:'5%'}}>🔥 320 kcal</span><span className="chip" style={{bottom:'10%',right:'8%'}}>🏆 12 day streak</span></div></div>
  <div className="grid mt">{[['💪','Workouts','Plans, categories & history','purple'],['🍎','Calories','Meals vs calories burned','orange'],['💧','Hydration','Daily goals & progress','blue'],['📈','Progress','Weight & weekly charts','green']].map(f=>
   <div key={f[1]} className={'card t-'+f[3]}><span className="ic">{f[0]}</span><b>{f[1]}</b><br/><small>{f[2]}</small></div>)}</div></>;
}
export function Auth({mode,onAuth,go}){
 const [f,sf]=useState({name:'',email:'',pass:'',height:'',weight:''}),[e,se]=useState(''),[b,sb]=useState(false),L=mode==='login',set=k=>ev=>sf({...f,[k]:ev.target.value});
 const submit=async()=>{se('');sb(true);const r=await api(L?'login':'register',f);sb(false);r.error?se(r.error):onAuth(r.state)};
 return <div className="auth card"><h1>{L?'Welcome back':'Create account'}</h1><p className="mu" style={{margin:'4px 0 18px'}}>{L?'Log in to your personal account.':'Create your own private fitness account.'}</p>
  {!L&&<><label>Full name</label><input value={f.name} onChange={set('name')}/></>}
  <label>Email</label><input type="email" value={f.email} onChange={set('email')}/><label>Password {!L&&'(6+ characters)'}</label><input type="password" value={f.pass} onChange={set('pass')} onKeyDown={ev=>ev.key==='Enter'&&submit()}/>
  {!L&&<div className="row"><div style={{flex:1}}><label>Height (cm)</label><input type="number" value={f.height} onChange={set('height')}/></div><div style={{flex:1}}><label>Weight (kg)</label><input type="number" value={f.weight} onChange={set('weight')}/></div></div>}
  {e&&<div className="err">{e}</div>}<button className="btn w" disabled={b} onClick={submit}>{b?'Please wait…':L?'Log in':'Register'}</button>
  <p className="mt"><a href="#" style={{color:'var(--pri)'}} onClick={ev=>{ev.preventDefault();go(L?'register':'login')}}>{L?'No account? Register':'Have an account? Log in'}</a></p></div>;
}
