import React, { useState } from 'react';
import { BookOpen, Menu, X } from 'lucide-react';
export default function Header({onAuth}) {
 const [open,setOpen]=useState(false);
 const links=[['Home','#home'],['Reviewers','#reviewers'],['Question Bank','#question-bank'],['Practice Tests','#practice'],['Mock Exams','#mock'],['Resources','#resources']];
 return <header className="header"><div className="nav-shell"><a className="brand" href="#home"><span className="brand-icon"><BookOpen size={23}/></span><span>Sagot<span className="brand-accent">Kita</span></span></a><button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button><nav className={open?'nav open':'nav'}>{links.map(([n,h])=><a key={n} href={h} onClick={()=>setOpen(false)}>{n}</a>)}</nav><div className="nav-cta"><button className="button button-quiet" onClick={()=>onAuth('login')}>Log in</button><button className="button button-primary" onClick={()=>onAuth('register')}>Get started</button></div></div></header>
}
