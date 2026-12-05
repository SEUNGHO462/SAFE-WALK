import React, {useEffect, useState} from 'react';
import Layout from './Layout.jsx';
import {currentUser, nextPage, supabase} from '../lib/auth.js';
import '../styles/auth.css';

export default function ProtectedPage({active, children}) {
  const [user, setUser] = useState(null);
  const [signingOut, setSigningOut] = useState(false);
  const [message, setMessage] = useState('로그인 상태를 확인하고 있어요.');

  useEffect(() => {
    const destination = nextPage(location.pathname + location.search + location.hash);
    const loginUrl = '/login.html?' + new URLSearchParams({next: destination});
    if (!supabase) {
      location.replace(loginUrl);
      return;
    }

    let active = true;
    currentUser().then(user => {
      if (!active) return;
      if (user) setUser(user);
      else location.replace(loginUrl);
    }).catch(error => {
      if (!active) return;
      if (error.status === 401 || error.status === 403 || error.name === 'AuthSessionMissingError') {
        location.replace(loginUrl);
        return;
      }
      setMessage('로그인 상태를 확인하지 못했어요. 페이지를 새로고침해 주세요.');
    });

    return () => { active = false; };
  }, []);

  async function signOut() {
    setSigningOut(true);
    setMessage('');
    try {
      const {error} = await supabase.auth.signOut({scope: 'local'});
      if (error) throw error;
      location.replace('/index.html');
    } catch {
      setMessage('로그아웃하지 못했어요. 다시 시도해 주세요.');
      setSigningOut(false);
    }
  }

  return <Layout active={active} signOut={user ? signOut : undefined} signingOut={signingOut}>
    {user ? <>
      {message && <p className="auth-page-message" role="alert">{message}</p>}
      {children}
    </> : <p className="auth-page-message" role="status">{message}</p>}
  </Layout>;
}
