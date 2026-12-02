import {useState,useEffect} from 'react';
import Home from './pages/Home.jsx';
import Studio from './pages/Studio.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import './App.css';
export default function App(){const [lang,setLang]=useState(()=>localStorage.getItem('nextqr-language')==='es'?'es':'en');const t=(en,es)=>lang==='es'?es:en;useEffect(()=>{document.documentElement.lang=lang;localStorage.setItem('nextqr-language',lang)},[lang]);return <><Header t={t} lang={lang} setLang={setLang}/>{location.pathname.replace(/\/$/,'')==='/studio'?<Studio t={t}/>:<Home t={t}/>}<Footer t={t}/></>}
