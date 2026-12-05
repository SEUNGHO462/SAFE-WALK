import React, { useMemo, useState } from "react";
import { Upload, Link2, Database, Download } from "lucide-react";
import { facilities, byId, types, nearby, num, validateLinks } from "../lib/data";
import FacilityDetail from "../components/FacilityDetail";
export default function Connections() {
  const params = new URLSearchParams(location.search);
  const [base, setBase] = useState(params.get("facility") && byId.has(params.get("facility")) ? params.get("facility") : facilities.find((f) => f.name === "문화치안센터").id);
  const [query, setQuery] = useState(""), [radius, setRadius] = useState(300), [mode, setMode] = useState("distance"), [kind, setKind] = useState("all"), [edges, setEdges] = useState([]), [loaded, setLoaded] = useState(false), [message, setMessage] = useState(""), [picked, setPicked] = useState(null);
  const facility = byId.get(base);
  const options = useMemo(() => facilities.filter((f) => `${f.name} ${f.address.join(" ")} ${f.id}`.toLowerCase().includes(query.toLowerCase())).slice(0, 80), [query]);
  const results = useMemo(() => {
    const rows = mode === "distance" ? nearby(facility, radius).map((f) => ({ facility: f, relation: "주변 시설", evidence: `좌표 간 직선거리 ${Math.round(f.distance)}m · 반경 ${radius}m 이내`, distance: f.distance })) : edges.filter((e) => e.source === base || e.target === base).map((e) => ({ facility: byId.get(e.source === base ? e.target : e.source), relation: e.relation, evidence: e.evidence }));
    return rows.filter((r) => kind === "all" || r.facility.type === kind);
  }, [base, radius, mode, edges, kind]);
  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    try {
      if (file.size > 30 * 1024 * 1024) throw Error("파일 크기는 30MB 이하여야 합니다.");
      const parsed = validateLinks(JSON.parse(await file.text()));
      setEdges(parsed);
      setLoaded(true);
      setMode("linked");
      setPicked(null);
      setMessage(`${file.name} · 연결 ${num(parsed.length)}건을 읽었습니다. 파일은 서버에 전송하지 않습니다.`);
    } catch (err) {
      setMessage(err.message);
    }
    e.target.value = "";
  }
  function resetSelection(fn) {
    fn();
    setPicked(null);
  }
  return <div className="container workspace"><div className="page-title"><div><span className="eyebrow">CONNECTED DATA EXPLORER</span><h1>데이터 연결 탐색</h1><p>한 시설을 기준으로, 함께 살펴볼 시설과 연결 근거를 확인합니다.</p></div><span className="scope"><Link2 size={16} /> 조건별 탐색</span></div><div className="connection-layout"><div><section className="panel filters"><div className="tabs"><button aria-pressed={mode === "distance"} onClick={() => resetSelection(() => setMode("distance"))}>좌표 기반 주변 조회</button><button aria-pressed={mode === "linked"} onClick={() => resetSelection(() => setMode("linked"))}>가져온 연결 결과</button></div><div className="filter-grid"><label>시설 검색<input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="시설명 또는 주소" /></label><label>기준 시설<select value={base} onChange={(e) => resetSelection(() => setBase(e.target.value))}>{!options.some((f) => f.id === base) && <option value={base}>{facility.name} · {facility.sourceId}</option>}{options.map((f) => <option key={f.id} value={f.id}>{f.name} · {f.sourceId}</option>)}</select></label><label>조회 반경<select disabled={mode === "linked"} value={radius} onChange={(e) => resetSelection(() => setRadius(Number(e.target.value)))}>{[100, 300, 500].map((r) => <option key={r} value={r}>{r}m</option>)}</select></label></div><small>검색에 일치하는 시설 중 앞 80개를 선택 목록에 표시합니다.</small></section><section className="panel connection-results"><div className="results-heading"><div><span className="eyebrow">{mode === "distance" ? "COORDINATE DISTANCE" : "IMPORTED LINKS"}</span><h2>{facility.name} 주변 살펴보기</h2></div><strong>{num(results.length)}<small>건</small></strong></div><div className="tabs">{[["all", "전체"], ...Object.entries(types).map(([k, v]) => [k, v.label])].map(([k, v]) => <button key={k} aria-pressed={kind === k} onClick={() => resetSelection(() => setKind(k))}>{v}</button>)}</div><p className="subtle">{mode === "distance" ? `선택 시설 제외 · 좌표 간 직선거리 ${radius}m 이내 · 관리·관할 관계가 아닙니다.` : loaded ? "가져온 파일에 기록된 연결과 근거입니다. 내용의 정확성을 자동으로 검증한 것은 아닙니다." : "연결 결과 파일이 아직 없습니다. 오른쪽에서 JSON 파일을 가져오면 이 영역에 표시됩니다."}</p>{results.length > 0 ? <><div className="tile-grid" aria-label="연결된 시설 선택">{results.slice(0, 240).map((r, i) => <button key={r.facility.id + ":" + i} style={{ background: types[r.facility.type].color }} className={picked === r ? "picked" : ""} title={`${r.facility.name} · ${r.relation}`} aria-label={`${r.facility.name} · ${r.relation}`} onClick={() => setPicked(r)} />)}</div><small>각 칸은 연결 결과 1건입니다. 크기는 동일하며 앞 240건을 표시합니다.</small><div className="result-detail"><div className="result-list">{results.slice(0, 100).map((r, i) => <button key={r.facility.id + ":" + i} className={picked === r ? "selected" : ""} onClick={() => setPicked(r)}><span className={"pill " + r.facility.type}>{types[r.facility.type].label}</span><strong>{r.facility.name}</strong><small>{r.distance !== void 0 ? `직선 ${Math.round(r.distance)}m` : r.relation}</small></button>)}<small>앞 100건 표시</small></div><div className="evidence-card">{picked ? <><span className="eyebrow">SELECTED CONNECTION</span><h3>{picked.facility.name}</h3><dl><dt>기준 시설</dt><dd>{facility.name}</dd><dt>관계</dt><dd>{picked.relation}</dd><dt>근거</dt><dd>{picked.evidence}</dd></dl><FacilityDetail facility={picked.facility} /></> : <div className="empty"><Link2 size={28} /><h3>연결 결과를 선택해 보세요</h3><p>시설 정보와 연결 근거가 여기에 표시됩니다.</p></div>}</div></div></> : <div className="empty"><Database size={36} /><h3>{mode === "linked" && !loaded ? "연결 데이터를 넣을 자리" : "조건에 맞는 연결 결과가 없습니다"}</h3><p>{mode === "linked" && !loaded ? "데이터 연결 작업이 끝나면 결과 파일을 가져오세요." : "기준 시설·유형·반경을 바꾸어 보세요."}</p></div>}</section></div><aside><section className="panel import-panel"><span className="eyebrow">YOUR LINKED DATA</span><h3>연결 결과 가져오기</h3><p>데이터 연결 작업 후, 시설 ID와 관계·근거를 담은 JSON을 넣어주세요.</p><label className="button primary full upload"><Upload size={17} /> JSON 파일 선택<input type="file" accept=".json,application/json" onChange={upload} /></label><a className="button outline full" href="/link-schema.json" download><Download size={16} /> 입력 형식 내려받기</a>{message && <p role="status" className="import-status">{message}</p>}<small>파일은 현재 브라우저 메모리에만 유지됩니다. 새로고침하면 다시 선택해야 합니다.</small></section><section className="panel guide-panel"><h3>두 가지 조회의 차이</h3><h4>좌표 기반 주변 조회</h4><p>현재 시설 데이터로 직선거리를 계산합니다. 별도의 연결 파일 없이 사용할 수 있습니다.</p><h4>가져온 연결 결과</h4><p>추후 완성한 주소·지역·시설 간 연결을 표시하는 영역입니다. 화면에 없는 관계를 임의로 만들지 않습니다.</p></section><section className="panel"><FacilityDetail facility={facility} /></section></aside></div></div>;
}
