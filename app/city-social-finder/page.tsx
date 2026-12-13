'use client';
import {useMemo,useState} from 'react';
type Profile={platform:'Instagram'|'TikTok';handle:string;city:string;niche:string;url:string;status:'New'|'Reviewed'|'Contacted';evidence:string};
const niches=['fitness','beauty','restaurants','fashion','real estate','UGC creator','business'];
const presets=['Cali, Colombia','Medellín, Colombia','Bogotá, Colombia','Los Angeles, USA','Chicago, USA'];
function csv(rows:string[][]){return rows.map(r=>r.map(v=>'"'+v.replace(/"/g,'""')+'"').join(',')).join('\r\n')}
export default function CitySocialFinder(){
 const [city,setCity]=useState('Cali, Colombia'),[niche,setNiche]=useState('fitness'),[platform,setPlatform]=useState<'Instagram'|'TikTok'>('Instagram');
 const [handle,setHandle]=useState(''),[evidence,setEvidence]=useState(''),[profiles,setProfiles]=useState<Profile[]>([]),[filter,setFilter]=useState('All'),[notice,setNotice]=useState('');
 const term=city.split(',')[0].trim();const query=[term,niche].filter(Boolean).join(' ');
 const links=[
 {label:'Search Instagram profiles on Google',url:'https://www.google.com/search?q='+encodeURIComponent('site:instagram.com/ "'+term+'" "'+niche+'"')},
 {label:'Search TikTok profiles on Google',url:'https://www.google.com/search?q='+encodeURIComponent('site:tiktok.com/@ "'+term+'" "'+niche+'"')},
 {label:'Search Instagram hashtags',url:'https://www.instagram.com/explore/tags/'+encodeURIComponent((term+niche).replace(/[^a-zA-Z0-9]/g,'').toLowerCase())+'/'},
 {label:'Search TikTok videos',url:'https://www.tiktok.com/search?q='+encodeURIComponent(query)}
 ];
 const shown=useMemo(()=>profiles.filter(p=>(filter==='All'||p.platform===filter)&&p.city.toLowerCase()===city.trim().toLowerCase()),[profiles,filter,city]);
 function add(){const clean=handle.trim().replace(/^@/,'');if(!/^[\w.]{2,30}$/.test(clean)){setNotice('Enter a valid username (letters, numbers, underscores or dots).');return}const url=platform==='Instagram'?'https://www.instagram.com/'+clean+'/':'https://www.tiktok.com/@'+clean; if(profiles.some(p=>p.url.toLowerCase()===url.toLowerCase())){setNotice('This profile is already in your list.');return}setProfiles(p=>[{platform,handle:clean,city:city.trim(),niche,url,status:'New',evidence:evidence.trim()},...p]);setHandle('');setEvidence('');setNotice('Profile added locally. Export CSV to retain it.')}
 function exportCSV(){const rows=[['platform','handle','city','niche','url','status','evidence'],...shown.map(p=>[p.platform,p.handle,p.city,p.niche,p.url,p.status,p.evidence])];const blob=new Blob([csv(rows)],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='city-social-profiles.csv';a.click();URL.revokeObjectURL(url)}
 const inputStyle={padding:'10px',border:'1px solid #aaa',borderRadius:8,width:'100%',background:'transparent',color:'inherit'} as const;
 return <main style={{maxWidth:1040,margin:'auto',padding:'36px 20px',fontFamily:'system-ui'}}>
 <a href="/" style={{color:'inherit'}}>← AI Lead Engine</a><h1>City Social Finder</h1><p>Find public Instagram and TikTok profiles by city and niche. Search links open the platforms; profiles are added manually after verification. A location mention is not proof of residence.</p>
 <section style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:14}}>
 <label>City<input list="city-presets" value={city} onChange={e=>setCity(e.target.value)} style={inputStyle}/><datalist id="city-presets">{presets.map(x=><option key={x} value={x}/>)}</datalist></label>
 <label>Niche<input list="niche-presets" value={niche} onChange={e=>setNiche(e.target.value)} style={inputStyle}/><datalist id="niche-presets">{niches.map(x=><option key={x} value={x}/>)}</datalist></label>
 </section><h2>Discover public profiles</h2><div style={{display:'flex',flexWrap:'wrap',gap:10}}>{links.map(l=><a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer" style={{border:'1px solid #777',padding:12,borderRadius:8,color:'inherit'}}>{l.label} ↗</a>)}</div>
 <h2>Add a verified profile</h2><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:12}}>
 <label>Platform<select style={inputStyle} value={platform} onChange={e=>setPlatform(e.target.value as 'Instagram'|'TikTok')}><option>Instagram</option><option>TikTok</option></select></label>
 <label>Public username<input style={inputStyle} placeholder="@username" value={handle} onChange={e=>setHandle(e.target.value)}/></label>
 <label>City evidence (optional)<input style={inputStyle} placeholder="Bio, post, or place mention" value={evidence} onChange={e=>setEvidence(e.target.value)}/></label>
 </div><p><button onClick={add} style={{padding:'12px 18px',cursor:'pointer'}}>Add profile</button> {notice}</p>
 <h2>Prospect list ({shown.length})</h2><div style={{display:'flex',gap:10,marginBottom:16}}><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Instagram</option><option>TikTok</option></select><button onClick={exportCSV} disabled={!shown.length}>Export CSV</button></div>
 <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',textAlign:'left'}}><thead><tr>{['Profile','Platform','Niche','Evidence','Status','Action'].map(x=><th key={x} style={{padding:10,borderBottom:'1px solid #888'}}>{x}</th>)}</tr></thead><tbody>{shown.map(p=><tr key={p.url}><td style={{padding:10}}><a href={p.url} target="_blank" rel="noopener noreferrer">@{p.handle}</a></td><td>{p.platform}</td><td>{p.niche}</td><td>{p.evidence||'Not provided'}</td><td><select value={p.status} onChange={e=>setProfiles(xs=>xs.map(x=>x.url===p.url?{...x,status:e.target.value as Profile['status']}:x))}><option>New</option><option>Reviewed</option><option>Contacted</option></select></td><td><button onClick={()=>setProfiles(xs=>xs.filter(x=>x.url!==p.url))}>Remove</button></td></tr>)}</tbody></table>{!shown.length&&<p>No profiles saved for this city yet. Start with a search above.</p>}</div>
 <p style={{fontSize:13,opacity:.75,marginTop:30}}>MVP: Profiles remain in this browser session until refresh; export before leaving. No automated scraping, bulk messaging, or private account access.</p>
 </main>
}