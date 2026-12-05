import React, {useEffect, useRef} from 'react';
import {Camera, Lightbulb, Shield, MapPin, Link2, ChevronDown, ExternalLink} from 'lucide-react';
import {data, num, facilities, nearby} from '../lib/data';

const facilityTypes = [
  {key:'cctv', title:'CCTV', Icon:Camera, description:'귀갓길 주변에 설치된 CCTV의 위치를 살펴봅니다.'},
  {key:'lamp', title:'보안등', Icon:Lightbulb, description:'동네 곳곳에 설치된 보안등의 위치와 분포를 확인합니다.'},
  {key:'police', title:'경찰관서', Icon:Shield, description:'주변 경찰서·지구대·파출소·치안센터의 위치를 찾습니다.'},
];

const exampleFacility = facilities.find(f => f.name === '문화치안센터') || facilities[0];
const exampleNearby = nearby(exampleFacility, 300);
const exampleCounts = facilityTypes.map(type => ({...type, count:exampleNearby.filter(f => f.type === type.key).length}));

export default function IntroductionEditorial() {
  const root = useRef(null);
  useEffect(() => {
    const element = root.current;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    if (!('IntersectionObserver' in window) || preference.matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold:0.12, rootMargin:'0px 0px -30px 0px'});
    element.classList.add('sw-motion');
    element.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    const reduce = () => {if (preference.matches) element.classList.remove('sw-motion');};
    preference.addEventListener('change', reduce);
    return () => {observer.disconnect(); preference.removeEventListener('change', reduce); element.classList.remove('sw-motion');};
  }, []);

  return <div className="sw-intro" ref={root}>
    <section className="sw-cover" aria-labelledby="sw-title">
      <img className="sw-cover-image" src="/assets/night-walk-hero.png" alt="따뜻한 조명이 켜진 주거 지역의 저녁 산책길을 표현한 이미지" width="1536" height="1024" fetchPriority="high"/>
      <div className="sw-cover-shade"/>
      <div className="sw-cover-copy">
        <span className="sw-kicker">일상의 길을, 조금 더 자세히</span>
        <h1 id="sw-title">공공데이터로 살피는<br/>오늘의 귀갓길.</h1>
        <p>CCTV, 보안등, 경찰관서의 위치를 한곳에서.<br/>익숙한 길 주변의 정보를 새롭게 발견하세요.</p>
        <a className="sw-light-link" href="/map.html">시설 지도 살펴보기 <MapPin size={19}/></a>
      </div>
      <a className="sw-scroll" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={19}/></a>
      <span className="sw-image-credit">AI 생성 서비스 소개 이미지 · 실제 군산 현장 사진 아님</span>
    </section>

    <a href="/map.html" className="sw-ribbon">지도로 확인하는 우리 동네 안전시설 <MapPin size={16}/></a>

    <section className="sw-welcome sw-width" id="about">
      <span className="sw-kicker" data-reveal>ABOUT SAFE-WALK</span>
      <h2 data-reveal>길을 선택하기 전,<br/>주변을 이해하는 시간.</h2>
      <p data-reveal>따로 찾아보던 안전시설 정보를 하나의 지도에 모았습니다.<br className="sw-desktop-break"/>
        시설의 위치와 주변 분포를 확인하고, 내게 필요한 정보를 살펴보세요.<br className="sw-desktop-break"/>
        SAFE-WALK는 공공데이터를 통해 귀갓길을 이해하는 새로운 시선을 제공합니다.</p>
      <a className="sw-button" data-reveal href="/map.html">우리 동네 탐색하기</a>
    </section>

    <section className="sw-editorial">
      <div className="sw-width">
        <div className="sw-editorial-heading" data-reveal>
          <span className="sw-kicker">PLACES, SEEN TOGETHER</span>
          <h2>지도 위의 한 점에서,<br/>우리 동네의 모습까지.</h2>
          <p>시설 하나의 위치뿐 아니라 주변에 어떤 시설이 있는지도 함께 살펴봅니다.<br/>공공데이터가 보여주는 정보를 바탕으로 익숙한 길을 다시 바라보세요.</p>
        </div>
        <div className="sw-photo-columns">
          <article className="sw-photo-story sw-story-left" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/night-walk-hero.png" alt="조명이 이어진 동네의 보행로를 표현한 이미지" width="1536" height="1024" loading="lazy"/></div>
            <span className="sw-caption">위치를 확인하다</span>
            <h3>지도</h3><p>주소와 시설명으로 검색하고,<br/>찾고 싶은 시설의 위치를 확인합니다.</p>
          </article>
          <article className="sw-photo-story sw-story-right" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/cctv-neighborhood.png" alt="동네 보행로 옆 CCTV와 조명 시설을 표현한 이미지" width="1024" height="1280" loading="lazy"/></div>
            <span className="sw-caption">정보를 함께 보다</span>
            <h3>공공데이터</h3><p>CCTV·보안등·경찰관서.<br/>서로 다른 시설 정보를 한곳에서 살펴봅니다.</p>
          </article>
          <article className="sw-photo-story sw-story-third" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/neighborhood-overview.png" alt="주거 지역의 여러 보행로와 조명을 넓게 바라본 서비스 소개용 이미지" width="1536" height="1024" loading="lazy"/></div>
            <span className="sw-caption">주변을 이해하다</span>
            <h3>우리 동네</h3><p>한 시설에서 주변의 다른 시설까지.<br/>위치와 분포를 함께 보며 동네의 모습을 이해합니다.</p>
          </article>
          <div className="sw-editorial-quote" data-reveal><span>SAFE-WALK</span><p>시설을 찾고, 주변을 살피고,<br className="sw-mobile-break"/>정보의 근거까지 확인하세요.</p><a href="/map.html">우리 동네 지도 열기 <MapPin size={16}/></a></div>
        </div>
      </div>
    </section>

    <section className="sw-experience sw-width">
      <div className="sw-experience-copy" data-reveal>
        <span className="sw-kicker">A CLOSER LOOK</span>
        <h2>찾는 것에서,<br/>이해하는 것까지.</h2>
        <p>어디에 있는지 확인하는 데서 끝나지 않도록.<br/>선택한 시설의 주변 정보와 데이터의 출처를<br className="sw-desktop-break"/> 함께 살펴볼 수 있습니다.</p>
        <ol className="sw-usage-steps">
          <li><MapPin size={19}/><div><strong>관심 있는 시설 찾기</strong><p>시설명·주소·식별자로 검색하고,<br/>CCTV·보안등·경찰관서 유형을 선택합니다.</p></div></li>
          <li><Camera size={19}/><div><strong>주변에 무엇이 있는지 보기</strong><p>선택 시설을 기준으로 100·300·500m<br/>반경 안의 다른 시설을 살펴봅니다.</p></div></li>
          <li><Link2 size={19}/><div><strong>정보의 근거 확인하기</strong><p>좌표 간 거리와 원본 식별자·출처를 확인하고,<br/>가져온 연결 결과는 별도로 구분해 봅니다.</p></div></li>
        </ol>
        <a className="sw-button" href="/connections.html">연결 탐색 살펴보기</a>
      </div>
      <div className="sw-experience-panels">
        <article className="sw-feature-card" data-reveal>
          <div className="sw-feature-picture">
            <img src="/assets/night-walk-hero.png" alt="" loading="lazy" width="1536" height="1024"/>
            <div><span>LOCATION</span><h3>우리 동네 시설, 한눈에.</h3></div><MapPin size={23}/>
          </div>
          <div className="sw-feature-body">
            <p>검색 결과에서 시설을 고르면 주소와 좌표, 원본 정보를 함께 확인할 수 있습니다. 필요한 위치는 카카오맵에서도 열어볼 수 있어요.</p>
            <div className="sw-feature-tags"><span>시설명·주소 검색</span><span>유형별 보기</span><span>원본 정보 확인</span></div>
            <a href="/map.html">시설 지도에서 찾아보기 <MapPin size={16}/></a>
          </div>
        </article>
        <article className="sw-feature-card" data-reveal>
          <div className="sw-feature-picture sw-feature-picture-context">
            <img src="/assets/neighborhood-overview.png" alt="" loading="lazy" width="1536" height="1024"/>
            <div><span>CONTEXT</span><h3>한 곳의 정보에서, 주변까지.</h3></div><Link2 size={23}/>
          </div>
          <div className="sw-feature-body">
            <p>시설을 선택하면 반경 안의 다른 시설 수와 거리를 살펴볼 수 있습니다. 실제 데이터로 계산한 예시를 확인해 보세요.</p>
            <div className="sw-live-example">
              <div className="sw-example-heading"><strong>{exampleFacility.name} 주변</strong><span>반경 300m</span></div>
              <div className="sw-example-counts">{exampleCounts.map(({key,title,Icon,count}) => <div key={key}><span><Icon size={15}/>{title}</span><strong>{count}<small>건</small></strong></div>)}</div>
              <small>현재 군산시 데이터 · 직선거리 기준 · 선택한 시설 제외</small>
            </div>
            <a href={`/connections.html?facility=${encodeURIComponent(exampleFacility.id)}`}>이 시설의 주변 정보 확인 <Link2 size={16}/></a>
          </div>
        </article>
      </div>
    </section>

    <section className="sw-data" id="data-guide">
      <div className="sw-width">
        <div className="sw-data-heading" data-reveal><span className="sw-kicker">OUR DATA</span><h2>서로 다른 데이터,<br/>하나의 탐색 경험.</h2><p>현재 제공 범위는 전북 군산시입니다.<br/>사용자가 제공한 시설 데이터를 바탕으로 구성했습니다.</p></div>
        <div className="sw-data-grid">{facilityTypes.map(({key,title,Icon,description},i) => <article key={key} data-reveal style={{'--sw-delay':`${i*100}ms`}}><Icon size={28}/><h3>{title}</h3><strong>{num(data.counts[key])}<small>건</small></strong><p>{description}</p><span>주소 · 좌표 · 원본 식별자</span></article>)}</div>
        <div className="sw-data-footnote" data-reveal><strong>데이터를 살펴볼 때 참고하세요.</strong><p>표시한 수치는 데이터 레코드 수로, 실제 기기 수나 서로 다른 설치 위치 수와 다를 수 있습니다. 좌표가 없는 보안등 10건은 지도용 데이터에서 제외했습니다. 주소가 없어도 좌표가 있으면 조회할 수 있습니다.</p><p>주변 조회는 좌표 간 직선거리 기준이며 관리·관할 관계 또는 경로의 안전성을 뜻하지 않습니다. 데이터의 위치 정보와 시설의 실제 운영 상태는 현장과 다를 수 있습니다.</p></div>
      </div>
    </section>

    <section className="sw-faq sw-width">
      <div data-reveal><span className="sw-kicker">BEFORE YOU EXPLORE</span><h2>궁금한 점을<br/>먼저 확인하세요.</h2></div>
      <div className="sw-faq-list" data-reveal>
        <details><summary>안전한 경로를 추천해 주는 서비스인가요?</summary><p>현재는 안전시설의 위치와 주변 정보를 제공하는 서비스입니다. 특정 경로의 안전성을 평가하거나 보장하지 않습니다.</p></details>
        <details><summary>지도가 표시되지 않을 때는 어떻게 하나요?</summary><p>로컬 실행 시 카카오맵 JavaScript 키와 실행 도메인 등록이 필요합니다. 설정 전에는 안내 이미지가 표시되며, 시설 목록과 좌표 기반 주변 조회는 사용할 수 있습니다.</p></details>
        <details><summary>데이터 연결 탐색에서는 무엇을 볼 수 있나요?</summary><p>선택한 시설 주변의 직선거리 기반 시설 목록을 확인할 수 있습니다. 별도로 완성한 연결 결과 JSON을 가져오면 해당 파일의 관계와 근거도 구분하여 살펴볼 수 있습니다.</p></details>
      </div>
    </section>

    <section className="sw-final">
      <div className="sw-final-photo"><img src="/assets/night-walk-hero.png" alt="저녁 조명이 켜진 보행로를 표현한 이미지" width="1536" height="1024" loading="lazy"/></div>
      <div className="sw-final-copy" data-reveal><span className="sw-kicker">YOUR NEXT WALK</span><h2>오늘 걷는 길을,<br/>조금 더 알아보세요.</h2><p>주변 안전시설의 위치부터 원본 정보까지.<br/>한눈에 살펴보고, 나에게 필요한 정보를 찾아보세요.</p><a href="/map.html" className="sw-button">시설 지도 시작하기 <ExternalLink size={16}/></a></div>
    </section>
    <div className="sw-art-note">이 페이지의 사진형 이미지는 AI로 생성한 서비스 소개용 이미지입니다.</div>
  </div>;
}
