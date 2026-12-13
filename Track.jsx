import { useState } from 'react';
import { EX, FOODS, bmiCat } from '../data.js';
import { Prog, Stat } from '../ui.jsx';

export function Workouts({u,act}){
 const [cx,scx]=useState(EX[0].n),[cd,scd]=useState(20),[cat,sc]=useState('All'),[pn,spn]=useState(''),[sel,ss]=useState([]),list=EX.filter(x=>cat==='All'||x.c===cat);
 const log=x=>act('workout_add',{n:x.n,c:x.c,d:x.d,k:x.k});
 return <><h1>Workouts</h1><p className="mu" style={{margin:'4px 0 14px'}}>Browse, plan and record your exercises.</p>
  <div className="row">{['All','Cardio','Strength','Flexibility'].map(c=><button key={c} className={'pill '+(c===cat?'on':'')} onClick={()=>sc(c)}>{c}</button>)}</div>
  <div className="card mt"><h2>Record a workout</h2><div className="row"><select style={{flex:2,margin:0}} value={cx} onChange={e=>scx(e.target.value)}>{EX.map(x=><option key={x.n}>{x.n}</option>)}</select>
  <input type="number" min="1" style={{flex:1,margin:0}} value={cd} onChange={e=>scd(e.target.value)} placeholder="Minutes"/>
  <button className="btn" onClick={()=>{const x=EX.find(e=>e.n===cx),m=+cd;if(m>0)log({...x,d:m,k:Math.round(x.k/x.d*m)})}}>Record</button></div><small>Choose an exercise and enter how long you trained. Calories are estimated automatically.</small></div>
 <div className="card scroll mt"><table><thead><tr><th>Exercise</th><th>Category</th><th>Time</th><th>Burn</th><th></th></tr></thead><tbody>
  {list.map(x=><tr key={x.n}><td><b>{x.n}</b></td><td><span className="tag">{x.c}</span></td><td>{x.d} min</td><td>{x.k} kcal</td><td><button className="btn s" onClick={()=>log(x)}>Record</button></td></tr>)}</tbody></table></div>
  <div className="grid g2 mt"><div className="card"><h2>Create workout plan</h2><label>Plan name</label><input value={pn} onChange={e=>spn(e.target.value)}/>
   {EX.map(x=><button key={x.n} className={'pill '+(sel.includes(x.n)?'on':'')} onClick={()=>ss(sel.includes(x.n)?sel.filter(a=>a!==x.n):[...sel,x.n])}>{x.n}</button>)}
   <div className="mt"><button className="btn" onClick={()=>{if(!pn||!sel.length)return;act('plan_add',{n:pn,items:sel});spn('');ss([])}}>Save plan</button></div></div>
  <div className="card"><h2>My plans</h2>{u.plans.length?u.plans.map((p,i)=><p key={i} style={{padding:'6px 0'}}><b>{p.n}</b><br/><small>{p.items.join(' · ')}</small> <button className="btn o s" onClick={()=>act('plan_del',{id:p.id})}>✕</button></p>):<small>No plans yet.</small>}
   <h2 style={{marginTop:16}}>History</h2>{u.workouts.slice(0,5).map((w,i)=><div key={i} className="row sp" style={{padding:'4px 0'}}><span>{w.n}</span><span><small>{w.d} min · {w.t}</small> <button className="btn o s" onClick={()=>act('workout_del',{id:w.id})}>✕</button></span></div>)}</div></div></>;
}
export function BMI({u}){
 const [h,sh]=useState(u.height),[w,sw]=useState(u.weights.at(-1).v),[r,sr]=useState(null),c=r&&bmiCat(r);
 return <><h1>BMI Calculator</h1><p className="mu" style={{margin:'4px 0 14px'}}>BMI = weight (kg) ÷ height (m)²</p><div className="grid g2"><div className="card">
  <label>Height (cm)</label><input type="number" value={h} onChange={e=>sh(e.target.value)}/><label>Weight (kg)</label><input type="number" value={w} onChange={e=>sw(e.target.value)}/>
  <button className="btn" onClick={()=>{const m=h/100;if(m>0&&w>0)sr(+(w/(m*m)).toFixed(1))}}>Calculate</button></div>
  <div className="card" style={{textAlign:'center'}}>{r?<><small>Your BMI</small><div style={{fontSize:64,fontWeight:800,color:c[1]}}>{r}</div><span className="tag" style={{background:c[1],color:'#fff'}}>{c[0]}</span></>:<small>Enter your details and press Calculate.</small>}
  <table style={{marginTop:16,fontSize:13}}><tbody>{[['Under 18.5','Underweight'],['18.5 – 24.9','Normal'],['25 – 29.9','Overweight'],['30 and above','Obese']].map(x=><tr key={x[0]}><td>{x[0]}</td><td>{x[1]}</td></tr>)}</tbody></table></div></div></>;
}
export function Calories({u,act}){
 const [fd,sfd]=useState(FOODS[0][0]),[sv,ssv]=useState(1),[n,sn]=useState(''),[k,sk]=useState(''),eaten=u.foods.reduce((s,f)=>s+f.k,0),burned=u.workouts.filter(w=>w.t==='Today').reduce((s,w)=>s+w.k,0);
 return <><h1>Calorie Tracker</h1><p className="mu" style={{margin:'4px 0 14px'}}>Log meals and compare with calories burned.</p>
  <div className="grid"><Stat i="🍽️" l="Consumed" v={eaten+' kcal'} tint="orange"/><Stat i="🔥" l="Burned" v={burned+' kcal'} tint="purple"/><Stat i="📊" l="Net" v={eaten-burned+' kcal'} tint="green"/></div>
  <div className="grid g2 mt"><div className="card"><h2>Food database</h2><label>Choose a food</label><select value={fd} onChange={e=>sfd(e.target.value)}>{FOODS.map(f=><option key={f[0]} value={f[0]}>{f[0]} – {f[1]} kcal</option>)}</select>
   <label>Servings</label><input type="number" min="1" value={sv} onChange={e=>ssv(e.target.value)}/>
   <button className="btn" onClick={()=>{const f=FOODS.find(x=>x[0]===fd);act('food_add',{n:f[0]+(sv>1?' ×'+sv:''),k:Math.round(f[1]*sv)})}}>Add to today</button>
   <h2 style={{marginTop:18}}>Or enter manually</h2><label>Food name</label><input value={n} onChange={e=>sn(e.target.value)}/><label>Calories (kcal)</label><input type="number" value={k} onChange={e=>sk(e.target.value)}/>
   <button className="btn" onClick={()=>{if(!n||!k)return;act('food_add',{n,k:+k});sn('');sk('')}}>Add</button></div>
  <div className="card"><h2>Today’s meals</h2>{u.foods.map((f,i)=><div key={i} className="row sp" style={{padding:'7px 0'}}><span>{f.n}</span><span><b>{f.k} kcal</b> <button className="btn o s" onClick={()=>act('food_del',{id:f.id})}>✕</button></span></div>)}</div></div></>;
}
export function Water({u,act}){
 const pct=Math.min(100,u.water/u.waterGoal*100);
 return <><h1>Water Tracker</h1><p className="mu" style={{margin:'4px 0 14px'}}>Stay hydrated through the day.</p><div className="grid g2"><div className="card t-blue" style={{textAlign:'center'}}>
  <svg viewBox="0 0 120 150" width="170"><defs><clipPath id="c"><rect x="25" y="15" width="70" height="120" rx="18"/></clipPath></defs><rect x="25" y="15" width="70" height="120" rx="18" fill="none" stroke="var(--blue-f)" strokeWidth="3"/><rect clipPath="url(#c)" x="25" y={135-1.2*pct} width="70" height={1.2*pct} fill="var(--blue-f)" opacity=".6"/></svg>
  <div style={{fontSize:30,fontWeight:800}}>{(u.water/1000).toFixed(2)} / {(u.waterGoal/1000).toFixed(1)} L</div><small>{Math.round(pct)}% of daily goal</small><Prog v={u.water} m={u.waterGoal} c="var(--blue-f)"/></div>
  <div className="card"><h2>Add intake</h2><div className="row">{[150,250,500].map(a=><button key={a} className="btn" onClick={()=>act('water_add',{ml:a})}>+{a} ml</button>)}<button className="btn o" onClick={()=>act('water_reset')}>Reset</button></div>
  <h2 style={{marginTop:20}}>Daily goal (ml)</h2><input type="number" defaultValue={u.waterGoal} onBlur={e=>act('goal_set',{waterGoal:+e.target.value||0})}/></div></div></>;
}
