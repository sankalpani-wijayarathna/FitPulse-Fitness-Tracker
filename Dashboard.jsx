import { useState } from 'react';
import { Ring, Prog, Stat, Bars } from '../ui.jsx';
const lab=v=>v>=85?'Excellent':v>=70?'Good':'Average';
export function Dashboard({u,act,go}){
 const [st,sst]=useState('');
 const burned=u.workouts.filter(w=>w.t==='Today').reduce((s,w)=>s+w.k,0),dur=u.workouts.filter(w=>w.t==='Today').reduce((s,w)=>s+w.d,0),eaten=u.foods.reduce((s,f)=>s+f.k,0);
 const ac=Math.min(100,Math.round(u.steps/u.stepGoal*100)),hyd=Math.min(100,Math.round(u.water/u.waterGoal*100)),
  wo=Math.min(100,Math.round(u.week.reduce((a,b)=>a+b,0)/150*100)),nut=eaten?Math.round(Math.max(0,100-Math.abs(eaten-2000)/20)):0,score=Math.round((ac+hyd+wo+nut)/4);
 return <><div className="card" style={{padding:0}}><div className="score"><div><small>Wellness Score</small><div><span className="n">{score}</span> <small>/100</small></div><small>{score>=70?'You’re doing great, keep going!':'Let’s get moving today!'}</small></div><Ring v={score}/></div>
  <div className="mini" style={{padding:'14px 10px'}}>{[['🏃','Activity',ac],['💧','Hydration',hyd],['💪','Workout',wo],['🍎','Nutrition',nut]].map(m=><div key={m[1]}><span style={{fontSize:20}}>{m[0]}</span><small>{m[1]}</small><b>{m[2]}</b><small>{lab(m[2])}</small></div>)}</div></div>
  <div className="row sp mt"><h2 style={{margin:0}}>Today’s Plan</h2><small>Daily goals</small></div>
  <div className="card t-green mt" style={{marginTop:10}}><div className="row sp"><div style={{flex:1}}><small>Daily Step Goal</small><div style={{fontSize:28,fontWeight:800}}>{u.steps.toLocaleString()} <small>/ {u.stepGoal.toLocaleString()}</small></div><Prog v={u.steps} m={u.stepGoal} c="var(--green-f)"/><div className="row"><input type="number" min="0" placeholder="Update today’s steps" value={st} onChange={e=>sst(e.target.value)} style={{flex:1,margin:0}}/><button className="btn s" onClick={()=>{if(st!==''){act('steps_set',{steps:+st});sst('')}}}>Save</button></div></div><span style={{fontSize:46}}>🌱</span></div></div>
  <h2 className="mt">Your Streaks</h2><div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>
   {[['🔥',u.streaks.workout,'Workout days','orange'],['🍎',u.streaks.food,'Food log days','purple'],['💧',u.streaks.water,'Hydration days','blue']].map(s=><Stat key={s[2]} i={s[0]} v={s[1]} l={s[2]} tint={s[3]}/>)}</div>
  <div className="grid mt"><Stat i="🔥" l="Calories burned" v={burned+' kcal'} tint="orange"/><Stat i="⏱️" l="Workout time" v={dur+' min'} tint="purple"/><Stat i="💧" l="Water" v={(u.water/1000).toFixed(1)+' L'} tint="blue"/><Stat i="⚖️" l="Current weight" v={u.weights.at(-1).v+' kg'} tint="green"/></div>
  <div className="card mt"><h2>Weekly activity (minutes)</h2><Bars a={u.week}/></div>
  <div className="card mt row sp" style={{background:'var(--purple-b)',cursor:'pointer'}} onClick={()=>go('progress')}><div className="row"><span style={{fontSize:34}}>🤖</span><div><b>AI Insight</b><br/><small>Your activity improved this week. Great job!</small></div></div><span>›</span></div></>;
}
