import React, { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { distance, types } from "../lib/data";
let sdkPromise;
function loadSdk(key) {
  if (window.kakao?.maps?.Map) return Promise.resolve(window.kakao);
  if (sdkPromise) return sdkPromise;
  sdkPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const timer = setTimeout(() => reject(Error("지도 로딩 시간이 초과되었습니다. 키와 도메인을 확인한 뒤 새로고침하세요.")), 15e3);
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(key)}&autoload=false&libraries=clusterer`;
    script.onload = () => {
      if (!window.kakao?.maps) {
        clearTimeout(timer);
        reject(Error("JavaScript 키와 카카오맵 사용 설정을 확인하세요."));
        return;
      }
      window.kakao.maps.load(() => {
        clearTimeout(timer);
        resolve(window.kakao);
      });
    };
    script.onerror = () => {
      clearTimeout(timer);
      reject(Error("지도 연결에 실패했습니다. 네트워크와 키를 확인하세요."));
    };
    document.head.appendChild(script);
  });
  return sdkPromise;
}
export default function KakaoMap({ items, selected, onSelect, radius = 300 }) {
  const ref = useRef(null), mapRef = useRef(null);
  const [ready, setReady] = useState(false), [error, setError] = useState(""), [visibleCount, setVisibleCount] = useState(0);
  const key = import.meta.env.VITE_KAKAO_MAP_KEY;
  useEffect(() => {
    let cancelled = false;
    if (!key) return;
    loadSdk(key).then((k) => {
      if (cancelled) return;
      const map = new k.maps.Map(ref.current, { center: new k.maps.LatLng(selected.lat, selected.lng), level: 5 });
      map.addControl(new k.maps.ZoomControl(), k.maps.ControlPosition.RIGHT);
      mapRef.current = map;
      setReady(true);
    }).catch((e) => !cancelled && setError(e.message));
    return () => {
      cancelled = true;
      mapRef.current = null;
    };
  }, [key]);
  useEffect(() => {
    if (!ready) return;
    const k = window.kakao, map = mapRef.current;
    const clusterer = new k.maps.MarkerClusterer({ map, averageCenter: true, minLevel: 6 });
    let markers = [];
    function render() {
      clusterer.clear();
      markers.forEach((m) => m.setMap(null));
      const bounds = map.getBounds(), p = map.getCenter(), center = { lat: p.getLat(), lng: p.getLng() };
      const visible = items.filter((f) => bounds.contain(new k.maps.LatLng(f.lat, f.lng))).sort((a, b) => distance(center, a) - distance(center, b));
      setVisibleCount(visible.length);
      markers = visible.slice(0, 1200).map((f) => {
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><circle cx="14" cy="14" r="12" fill="${types[f.type].color}" stroke="white" stroke-width="3"/></svg>`;
        const marker = new k.maps.Marker({ position: new k.maps.LatLng(f.lat, f.lng), title: `${f.name} · ${types[f.type].label}`, image: new k.maps.MarkerImage("data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg), new k.maps.Size(28, 28)) });
        k.maps.event.addListener(marker, "click", () => onSelect(f));
        return marker;
      });
      clusterer.addMarkers(markers);
    }
    render();
    k.maps.event.addListener(map, "idle", render);
    return () => {
      k.maps.event.removeListener(map, "idle", render);
      clusterer.clear();
      markers.forEach((m) => m.setMap(null));
    };
  }, [ready, items, onSelect]);
  useEffect(() => {
    if (!ready) return;
    const k = window.kakao, map = mapRef.current;
    map.panTo(new k.maps.LatLng(selected.lat, selected.lng));
    const circle = new k.maps.Circle({ map, center: new k.maps.LatLng(selected.lat, selected.lng), radius, strokeColor: "#24765a", strokeWeight: 1, fillColor: "#24765a", fillOpacity: 0.08 });
    return () => circle.setMap(null);
  }, [ready, selected, radius]);
  return <div className="map-shell"><div ref={ref} className="kakao-canvas" />{(!key || error) && <div className="map-placeholder"><img src="/assets/neighborhood.svg" alt="지도 연결 전 안내 일러스트" /><div><MapPin size={30} /><h3>{error ? "지도를 불러오지 못했어요" : "카카오맵 연결을 기다리고 있어요"}</h3><p>{error || "프로젝트의 .env.local에 JavaScript 키를 입력하면 실제 지도가 표시됩니다."}</p><small>아래 화면은 일러스트입니다. 시설 목록과 거리 조회는 실제 데이터로 작동합니다.</small></div></div>}{ready && <span className="map-status">현재 지도 영역 {visibleCount.toLocaleString()}건 · 최대 1,200개 마커 표시</span>}</div>;
}
