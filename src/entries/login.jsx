import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {MapPin} from 'lucide-react';
import Layout from '../components/Layout.jsx';
import {currentUser, nextPage, nextPageKey, supabase} from '../lib/auth.js';
import '../styles/common.css';
import '../styles/auth.css';

const params = new URLSearchParams(location.search);
const fragment = new URLSearchParams(location.hash.slice(1));
const returnedFromLogin = ['code', 'error', 'error_code'].some(key => params.has(key) || fragment.has(key));

function Login() {
  const [checking, setChecking] = useState(Boolean(supabase));
  const [provider, setProvider] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!supabase) return;
    let active = true;
    currentUser().then(user => {
      if (!active) return;
      if (user) {
        const savedPage = returnedFromLogin ? sessionStorage.getItem(nextPageKey) : null;
        sessionStorage.removeItem(nextPageKey);
        location.replace(nextPage(params.get('next') || savedPage));
        return;
      }
      if (returnedFromLogin) setError('로그인을 완료하지 못했어요. 계정을 다시 선택해 주세요.');
      setChecking(false);
    }).catch(() => {
      if (!active) return;
      setError('로그인 상태를 확인하지 못했어요. 다시 시도해 주세요.');
      setChecking(false);
    });
    return () => { active = false; };
  }, []);

  async function signIn(selectedProvider) {
    setProvider(selectedProvider);
    setError('');
    try {
      const destination = params.get('next') || (returnedFromLogin ? sessionStorage.getItem(nextPageKey) : null);
      sessionStorage.setItem(nextPageKey, nextPage(destination));
      const {error} = await supabase.auth.signInWithOAuth({
        provider: selectedProvider,
        options: {redirectTo: new URL('/login.html', location.origin).href},
      });
      if (error) throw error;
    } catch {
      setError('계정 로그인 페이지를 열지 못했어요. 다시 시도해 주세요.');
      setProvider('');
    }
  }

  return <Layout active="login">
    <section className="auth-section" aria-labelledby="login-title">
      <div className="auth-card">
        <MapPin className="auth-icon" aria-hidden="true"/>
        <h1 id="login-title">SAFE-WALK 로그인</h1>
        <p>로그인하고 군산시의 주변 시설을 살펴보세요.</p>
        <div className="auth-providers">
          <button type="button" onClick={() => signIn('google')} disabled={!supabase || checking || Boolean(provider)}>
            {provider === 'google' ? 'Google 연결 중…' : 'Google로 계속하기'}
          </button>
          <button type="button" className="auth-kakao" onClick={() => signIn('kakao')} disabled={!supabase || checking || Boolean(provider)}>
            {provider === 'kakao' ? '카카오 연결 중…' : '카카오로 계속하기'}
          </button>
        </div>
        {checking && <p role="status">로그인 상태를 확인하고 있어요.</p>}
        {!supabase && <p role="status">로그인 연결을 준비하고 있어요.</p>}
        {error && <p role="alert">{error}</p>}
        <a href="/index.html">서비스 소개로 돌아가기</a>
      </div>
    </section>
  </Layout>;
}

createRoot(document.getElementById('root')).render(<Login/>);
