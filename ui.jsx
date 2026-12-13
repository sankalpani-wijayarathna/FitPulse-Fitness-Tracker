export const Prog=({v,m,c='var(--pri)'})=><div className="bar"><i style={{width:Math.min(100,v/m*100)+'%',background:c}}/></div>;
export const Stat=({i,l,v,children,tint='purple'})=><div className={'card stat t-'+tint}><span className="ic">{i}</span><b>{v}</b><small>{l}</small>{children}</div>;
export function Ring({v,size=130}){const r=50,c=2*Math.PI*r;
 return <svg viewBox="0 0 120 120" width={size} height={size}><circle cx="60" cy="60" r={r} fill="none" stroke="rgba(255,255,255,.3)" strokeWidth="12"/>
 <circle cx="60" cy="60" r={r} fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${c*v/100} ${c}`} transform="rotate(-90 60 60)"/>
 <circle cx="60" cy="60" r="34" fill="rgba(255,255,255,.35)"/><circle cx="50" cy="56" r="3" fill="#3b3f8f"/><circle cx="70" cy="56" r="3" fill="#3b3f8f"/>
 <path d="M50 68q10 9 20 0" stroke="#3b3f8f" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>}
export function Line({data}){const w=420,h=170,p=28,vs=data.map(d=>d.v),mn=Math.min(...vs)-1,mx=Math.max(...vs)+1;
 const pt=data.map((d,i)=>[p+i*(w-2*p)/Math.max(1,data.length-1),h-p-(d.v-mn)/(mx-mn)*(h-2*p)]);
 return <svg viewBox={`0 0 ${w} ${h}`} width="100%"><polyline fill="none" stroke="var(--pri)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" points={pt.map(q=>q.join(',')).join(' ')}/>
 {pt.map((q,i)=><g key={i}><circle cx={q[0]} cy={q[1]} r="5" fill="var(--pri)"/><text x={q[0]} y={q[1]-10} fontSize="11" textAnchor="middle" fill="var(--tx)">{data[i].v}</text><text x={q[0]} y={h-6} fontSize="10" textAnchor="middle" fill="var(--mu)">{data[i].l}</text></g>)}</svg>}
export function Bars({a,b,labels}){const D=labels||['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],w=420,h=170,p=24,mx=Math.max(...a,...(b||[0]),10),bw=(w-2*p)/a.length,H=v=>v/mx*(h-2*p);
 return <svg viewBox={`0 0 ${w} ${h}`} width="100%">{a.map((v,i)=>{const x=p+i*bw;return <g key={i}>
 {b&&<rect x={x+4} y={h-p-H(b[i])} width={bw/2-6} height={H(b[i])} rx="5" fill="var(--mu)" opacity=".35"/>}
 <rect x={x+(b?bw/2-2:10)} y={h-p-H(v)} width={b?bw/2-6:bw-20} height={H(v)} rx="6" fill="var(--pri)"/>
 <text x={x+bw/2} y={h-6} fontSize="11" textAnchor="middle" fill="var(--mu)">{D[i]}</text></g>})}</svg>}
export function Mascot({size=260}){return <svg viewBox="0 0 300 300" width={size} height={size} className="float">
 <defs><radialGradient id="mg" cx="40%" cy="35%"><stop offset="0" stopColor="#c7d0ff"/><stop offset="1" stopColor="#6b7cf0"/></radialGradient></defs>
 <ellipse cx="150" cy="150" rx="135" ry="70" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="4" transform="rotate(35 150 150)"/>
 <ellipse cx="150" cy="150" rx="135" ry="70" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="3" transform="rotate(-35 150 150)"/>
 <circle cx="150" cy="150" r="82" fill="url(#mg)"/><circle cx="122" cy="140" r="8" fill="#2c2f6b"/><circle cx="178" cy="140" r="8" fill="#2c2f6b"/>
 <path d="M126 170q24 22 48 0" stroke="#2c2f6b" strokeWidth="7" fill="none" strokeLinecap="round"/>
 <circle cx="108" cy="162" r="9" fill="#ff9db5" opacity=".6"/><circle cx="192" cy="162" r="9" fill="#ff9db5" opacity=".6"/>
 <path d="M240 50l6 14 14 6-14 6-6 14-6-14-14-6 14-6z" fill="#fff"/></svg>}
