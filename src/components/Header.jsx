import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
export default function Header({onAuth,onNavigate,minimal=false}) {
 const [open,setOpen]=useState(false);
 const links=[['Home','home'],['Reviewers','reviewers'],['Question Bank','questions'],['Practice Tests','practice'],['Mock Exams','mock'],['Resources','progress']];
 return <header className="header"><div className="nav-shell"><button className="brand brand-button" onClick={()=>onNavigate?onNavigate('home'):window.location.assign('#home')}><span className="brand-icon"><BookOpen size={23}/></span><span>Sagot<span className="brand-accent">Kita</span></span></button>{!minimal&&<button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>}{!minimal&&<nav className={open?'nav open':'nav'}>{links.map(([n,v])=><button key={n} onClick={()=>{setOpen(false);if(onNavigate)onNavigate(v);else window.location.hash=v==='home'?'home':v==='reviewers'?'reviewers':v==='questions'?'question-bank':v==='practice'?'practice':v==='mock'?'mock':'resources';}}>{n}</button>)}</nav>}<div className="nav-cta"><button className="button button-quiet" onClick={()=>onAuth('login')}>Log in</button><button className="button button-primary" onClick={()=>onAuth('register')}>Get started</button></div></div></header>
}
