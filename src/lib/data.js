export const data = window.SAFE_WALK_DATA;
export const facilities = data.facilities;
export const byId = new Map(facilities.map((f) => [f.id, f]));
export const types = { cctv: { label: "CCTV", color: "#24765a" }, lamp: { label: "보안등", color: "#b88526" }, police: { label: "경찰관서", color: "#527bb3" } };
export const num = (n) => n.toLocaleString("ko-KR");
export function distance(a, b) {
  const r = Math.PI / 180, dlat = (a.lat - b.lat) * r, dlng = (a.lng - b.lng) * r;
  const h = Math.sin(dlat / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dlng / 2) ** 2;
  return 6371e3 * 2 * Math.asin(Math.sqrt(Math.min(1, h)));
}
export function nearby(f, radius) {
  return facilities.filter((x) => x.id !== f.id).map((x) => ({ ...x, distance: distance(f, x) })).filter((x) => x.distance <= radius).sort((a, b) => a.distance - b.distance);
}
export const mapLink = (f) => `https://map.kakao.com/link/map/${encodeURIComponent(f.name)},${f.lat},${f.lng}`;
export function validateLinks(value) {
  if (!value || !Array.isArray(value.links)) throw Error("links 배열을 가진 JSON 파일을 선택하세요.");
  if (value.links.length > 2e5) throw Error("최대 200,000개 연결까지 읽을 수 있습니다.");
  const keys = /* @__PURE__ */ new Set();
  return value.links.map((e, i) => {
    if (!byId.has(e.source) || !byId.has(e.target)) throw Error(`${i + 1}번째 연결의 시설 ID가 현재 데이터에 없습니다.`);
    if (e.source === e.target) throw Error(`${i + 1}번째 연결의 출발·도착 시설이 같습니다.`);
    if (typeof e.relation !== "string" || !e.relation.trim() || typeof e.evidence !== "string" || !e.evidence.trim()) throw Error(`${i + 1}번째 연결에 relation과 evidence가 필요합니다.`);
    const key = JSON.stringify([e.source, e.target, e.relation]);
    if (keys.has(key)) throw Error(`${i + 1}번째 연결이 중복되었습니다.`);
    keys.add(key);
    return { source: e.source, target: e.target, relation: e.relation.trim(), evidence: e.evidence.trim() };
  });
}
