import React from "react";
import { ExternalLink } from "lucide-react";
import { types, mapLink } from "../lib/data";
export default function FacilityDetail({ facility: f }) {
  return <div className="detail"><span className={"pill " + f.type}>{types[f.type].label}</span><h3>{f.name}</h3><p>{f.address.join(" / ") || "주소 미기재"}</p><dl><dt>원본 식별자</dt><dd>{f.sourceId}</dd><dt>데이터셋</dt><dd>{f.dataset}</dd><dt>좌표</dt><dd>{f.lat}, {f.lng}</dd><dt>출처 파일</dt><dd>{f.source}</dd></dl><a className="button outline full" href={mapLink(f)} target="_blank" rel="noreferrer">카카오맵에서 위치 확인 <ExternalLink size={15} /></a></div>;
}
