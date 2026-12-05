import React, {useState} from 'react';
import {Footprints, MapPin, Link2, Menu, X} from 'lucide-react';

const pages = [
  ['home', '/index.html', '서비스 소개'],
  ['map', '/map.html', '시설 지도'],
  ['connections', '/connections.html', '데이터 연결 탐색'],
];

export default function Layout({active, children, signOut, signingOut}) {
  const [menu, setMenu] = useState(false);
  return <>
    <a className="skip" href="#main">본문 바로가기</a>
    <header className="header">
      <a href="/index.html" className="brand"><span><Footprints size={23}/></span>SAFE-WALK</a>
      <button className="menu" aria-label="메뉴" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X/> : <Menu/>}</button>
      <nav className={menu ? 'open' : ''}>
        {pages.map(([id, url, label]) => <a key={id} href={url} aria-current={active === id ? 'page' : undefined}>{label}</a>)}
        {signOut && <button type="button" className="auth-sign-out" onClick={signOut} disabled={signingOut}>로그아웃</button>}
      </nav>
      <a href="/map.html" className="header-cta"><MapPin size={16}/> 탐색 시작</a>
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer>
      <a className="brand" href="/index.html"><Footprints/> SAFE-WALK</a>
      <span>공공데이터로 살펴보는 우리 동네.</span>
      <a href="/connections.html"><Link2 size={15}/> 연결 근거 확인</a>
      <small>미룡방범대 · SAFE-WALK</small>
    </footer>
  </>;
}
