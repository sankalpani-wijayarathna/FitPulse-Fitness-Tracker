import { useState } from 'react';
import { Line, Bars, Prog, Stat } from '../ui.jsx';

export function Progress({u,act}){
 const [w,sw]=useState(''),[per,sper]=useState('week'),cur=u.weights.at(-1).v,lost=(u.weights[0].v-cur).toFixed(1),mins=u.week.reduce((a,b)=>a+b,0),lm=u.lastWeek.reduce((a,b)=>a+b,0),days=u.week.filter(x=>x>0).length;
 const s0=u.weights[0].v,gw=Math.round(s0===u.goalWeight?100:Math.max(0,Math.min(100,(s0-cur)/(s0-u.goalWeight)*100)));
 const CH=[{t:'Daily step goal',p:Math.round(u.steps/u.stepGoal*100),a:u.steps.toLocaleString()+' / '+u.stepGoal.toLocaleString()+' steps',d:'Today',c:'green',i:'👟'},{t:'Water goal',p:Math.round(u.water/u.waterGoal*100),a:u.water+' / '+u.waterGoal+' ml',d:'Today',c:'sky',i:'💧'},{t:'150 workout minutes',p:Math.round(mins/150*100),a:mins+' / 150 min',d:'This week',c:'orange',i:'🔥'},{t:'Reach goal weight',p:gw,a:cur+' kg → '+u.goalWeight+' kg',d:'Overall',c:'blue',i:'🎯'}];
 return <><h1>Progress</h1><p className="mu" style={{margin:'4px 0 14px'}}>Push your limits. Earn rewards.</p>
  <div className="grid"><Stat i="⚖️" l="Weight change" v={(lost>0?'−':'+')+Math.abs(lost)+' kg'} tint="green"/><Stat i="🎯" l="To goal weight" v={Math.abs(cur-u.goalWeight).toFixed(1)+' kg'} tint="purple"/>
   <Stat i="✅" l="Active days (goal 5)" v={days+' / 5'} tint="orange"><Prog v={days} m={5} c="var(--orange-f)"/></Stat><Stat i="📈" l="vs last week" v={(mins>=lm?'+':'−')+Math.abs(mins-lm)+' min'} tint="blue"/></div>
  <div className="grid g2 mt"><div className="card"><h2>Weight trend (kg)</h2><Line data={u.weights}/><div className="row"><input type="number" placeholder="New weight (kg)" value={w} onChange={e=>sw(e.target.value)} style={{flex:1,margin:0}}/>
   <button className="btn" onClick={()=>{if(!w)return;act('weight_add',{v:+w});sw('')}}>Log</button></div></div>
  <div className="card"><div className="row sp"><h2 style={{margin:0}}>Activity (minutes)</h2><div>{['week','month'].map(k=><button key={k} className={'pill '+(per===k?'on':'')} onClick={()=>sper(k)}>{k==='week'?'Weekly':'Monthly'}</button>)}</div></div>
   {per==='week'?<><Bars a={u.week} b={u.lastWeek}/><small>Colour: this week · Grey: last week</small></>:<><Bars a={u.month} labels={['3 wks ago','2 wks ago','Last wk','This wk']}/><small>Total minutes per week over the last month</small></>}</div></div>
  <h2 className="mt">Challenges</h2><div className="grid g2">{CH.map(c=><div key={c.t} className={'card chall t-'+c.c}><div className="tt"><div className="row"><span className="ic">{c.i}</span><b>{c.t}</b></div><span className="pc">{Math.min(100,c.p)}%</span></div>
   <Prog v={Math.min(100,c.p)} m={100} c={`var(--${c.c}-f)`}/><div className="row sp"><small>{c.a}</small><small>{c.d}</small></div></div>)}</div></>;
}
export function Profile({u,act}){
 const [f,sf]=useState({name:u.name,height:u.height,age:u.age,goalWeight:u.goalWeight}),[p,sp]=useState({a:'',b:''}),[m,sm]=useState('');
 const F=(k,l,t='number')=><><label>{l}</label><input type={t} value={f[k]} onChange={e=>sf({...f,[k]:e.target.value})}/></>;
 return <><h1>My Profile</h1><p className="mu" style={{margin:'4px 0 14px'}}>Manage your personal details.</p><div className="grid g2">
  <div className="card"><h2>Personal information</h2>{F('name','Name','text')}{F('height','Height (cm)')}{F('age','Age')}{F('goalWeight','Goal weight (kg)')}<button className="btn" onClick={()=>{act('profile_update',f).then(()=>sm('Profile saved ✓'))}}>Save changes</button></div>
  <div className="card"><h2>Change password</h2><label>Current password</label><input type="password" value={p.a} onChange={e=>sp({...p,a:e.target.value})}/><label>New password</label><input type="password" value={p.b} onChange={e=>sp({...p,b:e.target.value})}/>
   <button className="btn" onClick={()=>{act('password_change',{a:p.a,b:p.b}).then(r=>{if(r.error)return sm(r.error);sp({a:'',b:''});sm('Password updated ✓')})}}>Update password</button></div></div>
  {m&&<p className="mu mt">{m}</p>}</>;
}
