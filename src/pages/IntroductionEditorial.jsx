import React, {useEffect, useRef} from 'react';
import {Camera, Lightbulb, Shield, MapPin, Link2, ChevronDown, ExternalLink} from 'lucide-react';
import {data, num, facilities, nearby} from '../lib/data';

const facilityTypes = [
  {key:'cctv', title:'CCTV', Icon:Camera, description:'걷는 길 주변의 CCTV 설치 위치를 확인할 수 있어요.'},
  {key:'lamp', title:'보안등', Icon:Lightbulb, description:'평소 지나는 골목과 보행로에 보안등이 어디에 있는지 살펴보세요.'},
  {key:'police', title:'경찰관서', Icon:Shield, description:'필요할 때 찾아볼 수 있도록 가까운 지구대·파출소·치안센터의 위치를 확인해 두세요.'},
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
    const threshold = 0.12;
    const observe = (selector, bottomMargin) => {
      const observer = new IntersectionObserver((entries, observer) => {
        for (const entry of entries) {
          if (!entry.isIntersecting || entry.intersectionRatio < threshold) continue;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }, {threshold, rootMargin: `0px 0px -${bottomMargin}px 0px`});
      element.querySelectorAll(selector).forEach(el => observer.observe(el));
      return observer;
    };

    element.classList.add('sw-motion');
    const otherSections = observe('[data-reveal]:not(.sw-photo-story)', 30);
    const storyRows = observe('.sw-photo-story[data-reveal]', Math.min(180, Math.round(window.innerHeight / 4)));
    const reduce = () => {if (preference.matches) element.classList.remove('sw-motion');};
    preference.addEventListener('change', reduce);
    return () => {
      otherSections.disconnect();
      storyRows.disconnect();
      preference.removeEventListener('change', reduce);
      element.classList.remove('sw-motion');
    };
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
        <div className="sw-photo-stories">
          <article className="sw-photo-story" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/night-walk-hero.png" alt="조명이 이어진 동네의 보행로" width="1536" height="1024" loading="lazy"/></div>
            <div className="sw-story-copy">
              <span className="sw-caption">위치를 확인하다</span>
              <h3>지도</h3>
              <p>지도에 표시된 시설을 눌러 기준 위치를 정해 보세요. 그 지점 주변의 CCTV, 보안등, 경찰관서가 어디에 있는지 살펴볼 수 있습니다.</p>
              <p>반경을 바꾸면 가까운 곳부터 조금 더 먼 곳까지, 주변 시설의 분포를 비교할 수 있습니다.</p>
            </div>
          </article>
          <article className="sw-photo-story sw-photo-story-reversed" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/cctv-neighborhood.png" alt="동네 보행로 옆 CCTV와 보안등" width="1024" height="1280" loading="lazy"/></div>
            <div className="sw-story-copy">
              <span className="sw-caption">정보를 함께 보다</span>
              <h3>공공데이터</h3>
              <p>기관마다 따로 공개한 CCTV, 보안등, 경찰관서 정보를 한 지도에 모았습니다. 같은 동네를 기준으로 놓고 보면 시설이 모여 있는 구간과 드문 구간을 함께 읽을 수 있습니다.</p>
              <p>시설의 위치와 함께 주소, 원본 식별자, 데이터 출처도 확인할 수 있습니다.</p>
            </div>
          </article>
          <article className="sw-photo-story" data-reveal>
            <div className="sw-photo-frame"><img src="/assets/neighborhood-overview.png" alt="주거 지역의 보행로와 조명을 바라본 동네 전경" width="1536" height="1024" loading="lazy"/></div>
            <div className="sw-story-copy">
              <span className="sw-caption">주변을 이해하다</span>
              <h3>우리 동네</h3>
              <p>집으로 향하기 전에 평소 걷는 길 주변을 살펴보세요. 보안등이 있는 구간과 필요할 때 들를 수 있는 경찰관서가 어디인지 미리 알아둘 수 있습니다.</p>
              <p>익숙한 길의 주변 정보를 바탕으로 오늘의 귀갓길을 준비해 보세요.</p>
            </div>
          </article>
          <div className="sw-editorial-quote" data-reveal><span>SAFE-WALK</span><p>시설을 찾고, 주변을 살피고,<br className="sw-mobile-break"/>정보의 근거까지 확인하세요.</p><a href="/map.html">우리 동네 지도 열기 <MapPin size={16}/></a></div>
        </div>
      </div>
    </section>

    <section className="sw-experience sw-width">
      <div className="sw-experience-copy" data-reveal>
        <span className="sw-kicker">이용 안내</span>
        <h2>귀갓길 주변을<br/>미리 살펴보세요</h2>
        <p>집 근처나 자주 지나는 길을 지도에서 찾아보세요. 지도에 표시된 시설 하나를 고르면 그 주변에 어떤 시설이 있는지 함께 볼 수 있어요.</p>
        <ol className="sw-usage-steps">
          <li><MapPin size={19}/><div><strong>지도에서 기준이 될 시설을 고르세요</strong><p>평소 지나는 길 근처에서 CCTV, 보안등, 경찰관서 중 하나를 눌러 보세요.</p></div></li>
          <li><Camera size={19}/><div><strong>얼마나 넓게 볼지 정하세요</strong><p>‘주변 시설 조회’에서 반경을 100m, 300m, 500m 중 하나로 바꾸면, 선택한 시설 주변에 어떤 시설이 있는지 비교할 수 있어요.</p></div></li>
          <li><Link2 size={19}/><div><strong>주변 시설의 위치를 확인하세요</strong><p>‘이 시설의 연결 탐색’을 누르면 주변 시설까지의 거리를 볼 수 있어요. 시설 상세에서는 주소와 데이터 출처도 확인할 수 있습니다.</p></div></li>
        </ol>
        <a className="sw-button" href="/connections.html">연결 탐색 살펴보기</a>
      </div>
      <div className="sw-experience-panels">
        <article className="sw-feature-card" data-reveal>
          <div className="sw-feature-picture">
            <img src="/assets/night-walk-hero.png" alt="" loading="lazy" width="1536" height="1024"/>
            <div><h3>시설 지도에서 위치 찾기</h3></div><MapPin size={23}/>
          </div>
          <div className="sw-feature-body">
            <p>지도에서 보안등만 보고 싶다면 ‘보안등’을 선택하세요. 시설 표시를 누르면 주소와 주변 시설이 표시되고, 자세한 위치는 카카오맵에서 열어볼 수 있어요.</p>
            <a href="/map.html">시설 지도에서 찾아보기 <MapPin size={16}/></a>
          </div>
        </article>
        <article className="sw-feature-card" data-reveal>
          <div className="sw-feature-picture sw-feature-picture-context">
            <img src="/assets/neighborhood-overview.png" alt="" loading="lazy" width="1536" height="1024"/>
            <div><h3>문화치안센터 주변 살펴보기</h3></div><Link2 size={23}/>
          </div>
          <div className="sw-feature-body">
            <p>문화치안센터를 기준으로 지도를 열면 반경 300m 안의 시설을 볼 수 있어요. 아래 숫자를 확인한 뒤, 주변 시설 목록에서 각각 얼마나 떨어져 있는지 살펴보세요.</p>
            <div className="sw-live-example">
              <div className="sw-example-heading"><strong>{exampleFacility.name} 주변</strong><span>반경 300m</span></div>
              <div className="sw-example-counts">{exampleCounts.map(({key,title,Icon,count}) => <div key={key}><span><Icon size={15}/>{title}</span><strong>{count}<small>건</small></strong></div>)}</div>
              <small>문화치안센터를 뺀 주변 시설 집계 · 직선거리 기준</small>
            </div>
            <a href={`/connections.html?facility=${encodeURIComponent(exampleFacility.id)}`}>이 시설의 주변 정보 확인 <Link2 size={16}/></a>
          </div>
        </article>
      </div>
    </section>

    <section className="sw-data" id="data-guide">
      <div className="sw-width">
        <div className="sw-data-heading" data-reveal><span className="sw-kicker">데이터 안내</span><h2>군산시 지도에서<br/>볼 수 있는 시설</h2><p>군산시의 CCTV, 보안등, 경찰관서 공공데이터를 지도에서 함께 볼 수 있어요.</p></div>
        <div className="sw-data-grid">{facilityTypes.map(({key,title,Icon,description},i) => <article key={key} data-reveal style={{'--sw-delay':`${i*100}ms`}}><Icon size={28}/><h3>{title}</h3><strong>{num(data.counts[key])}<small>건</small></strong><p>{description}</p></article>)}</div>
        <div className="sw-data-footnote" data-reveal><strong>지도에 표시된 건수와 거리 읽는 법</strong><p>위 숫자는 지도에 표시할 수 있는 데이터의 건수예요. 한 지점에 여러 장비가 있으면 실제 장비 수와 달라질 수 있어요. 주소가 없는 시설도 좌표가 있으면 지도에 표시하며, 좌표가 없는 보안등 10건은 집계에서 빠져 있어요.</p><p>표시된 거리는 시설 사이의 직선거리예요. 실제 보행 거리는 길찾기에서, 시설의 운영 상태는 방문 전에 확인해 주세요.</p></div>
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
  </div>;
}
