# SAFE-WALK

CCTV·보안등·경찰관서의 위치와 주변 정보를 함께 살펴보는 React 웹사이트입니다. 현재 화면용 데이터 범위는 전북 군산시입니다.

## 페이지

| 페이지 | HTML | React 시작 파일 | 주요 스타일 |
| --- | --- | --- | --- |
| 서비스 소개·데이터 안내 | `index.html` | `src/entries/home.jsx` | `IntroductionEditorial.css`, `IntroductionContent.css` |
| 로그인 | `login.html` | `src/entries/login.jsx` | `auth.css` |
| 시설 지도 | `map.html` | `src/entries/map.jsx` | `FacilityMap.css` |
| 데이터 연결 탐색 | `connections.html` | `src/entries/connections.jsx` | `Connections.css` |

메뉴를 클릭하면 각각의 HTML 문서로 이동합니다. React 페이지와 페이지별 CSS를 분리했으며 공통 메뉴와 기본 스타일만 공유합니다.

## 로컬 실행

Node.js와 npm이 필요합니다. Node.js 22 LTS 이상을 권장합니다.

```powershell
npm.cmd install
npm.cmd run dev
```

기본 실행 주소는 `http://127.0.0.1:5177/`입니다. 터미널에 표시되는 실제 주소를 확인하세요. PowerShell에서 `npm.ps1` 실행 정책 오류가 나면 위처럼 `npm.cmd`를 사용하면 됩니다.

## 카카오맵 설정

1. `.env.example`을 `.env.local`로 복사합니다.
2. 다음 값에 카카오 **JavaScript 키**를 입력합니다.

```env
VITE_KAKAO_MAP_KEY=your_javascript_key
```

3. 카카오 Developers에서 카카오맵을 활성화하고 해당 JavaScript 키의 SDK 도메인에 실행 주소를 등록합니다.
4. 개발 서버를 다시 시작합니다.

REST API 키나 Admin 키를 넣지 마세요. `.env.local`은 Git에 포함되지 않습니다. `VITE_` 변수는 브라우저용 빌드에 포함되므로 JavaScript 키는 SDK 도메인 제한으로 관리해야 합니다. 지도 SDK 설정은 [카카오맵 공식 문서](https://apis.map.kakao.com/web/guide/)를 참고하세요.

키가 없으면 지도 영역에 안내 이미지를 표시합니다. 시설 검색과 좌표 기반 주변 조회는 별도로 사용할 수 있습니다.

## Supabase 로그인 설정

1. Supabase 프로젝트의 URL과 Publishable key를 로컬 `.env.local`에 추가합니다. Netlify에서는 같은 이름의 빌드 환경 변수를 설정합니다.

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

2. Supabase의 **Authentication → URL Configuration**에서 **Site URL**을 배포 사이트 주소로 지정합니다. **Redirect URLs**에는 `http://127.0.0.1:5177/login.html`과 실제 배포 주소의 `/login.html`을 추가합니다.
3. **Authentication → Sign In / Providers**에서 Google과 Kakao를 켭니다. Google의 OAuth 클라이언트 ID·보안 비밀번호와 카카오의 REST API 키·카카오 로그인 Client Secret은 Supabase 제공자 설정에 입력합니다. Google과 Kakao 쪽에는 Supabase가 표시하는 `/auth/v1/callback` 주소를 등록합니다. [Google 설정](https://supabase.com/docs/guides/auth/social-sign-in/auth-google), [Kakao 설정](https://supabase.com/docs/guides/auth/social-sign-in/auth-kakao)
4. 개발 서버를 다시 시작하거나 Netlify에서 다시 빌드합니다. 로그인 화면에서 두 제공자가 동작하는지 각각 확인합니다.

서비스 소개는 공개입니다. 로그인 확인은 지도와 연결 탐색 화면에 적용되며, 화면에 쓰이는 공공데이터 파일은 정적 자산으로 제공됩니다.

## 포함 기능

- 시설명·주소·식별자 검색 및 시설 유형 필터
- 선택 시설의 주소·좌표·원본 식별자·출처 확인
- 반경 100·300·500m 이내 시설 직선거리 조회
- JSON 연결 결과 가져오기 및 연결 근거 표시
- 사진 중심 소개 페이지, 스크롤 등장 효과 및 모션 줄이기 대응

연결 결과 입력 형식은 `public/link-schema.json`을 참고하세요. 파일은 브라우저 메모리에서만 읽으며 새로고침하면 다시 가져와야 합니다. TTL·CSV를 자동으로 변환하거나 서버에 저장하는 기능은 포함되어 있지 않습니다.

## 화면용 데이터

`public/data.js`에는 제공된 시설 데이터 중 화면에서 사용하는 레코드가 들어 있습니다.

| 유형 | 레코드 수 |
| --- | ---: |
| CCTV | 3,305 |
| 보안등 | 18,056 |
| 경찰관서 | 31 |
| 합계 | 21,392 |

좌표가 없는 보안등 10건은 지도용 데이터에서 제외했습니다. 수치는 실제 기기 수나 서로 다른 설치 위치 수와 같지 않을 수 있습니다. 주변 조회는 좌표 간 직선거리이며 관리·관할 관계나 경로의 안전성을 뜻하지 않습니다. 실제 시설 운영 상태와 위치 정확성은 원천 자료 및 현장 확인이 필요합니다.

이 저장소에는 별도 원본 수집 파일, 정제 작업 파일, API 키, 로컬 백업은 넣지 않았습니다. 데이터 재배포·서비스 운영 전 원천별 이용 조건과 표시 의무를 확인하세요.

## 검사·빌드

```powershell
node tests/data.test.mjs
npm.cmd run build
npm.cmd run preview
```

빌드 결과는 `dist/`에 생성됩니다. 배포 시 `index.html`, `login.html`, `map.html`, `connections.html`과 관련 정적 자산을 함께 제공해야 합니다. 이 저장소 업로드 자체로 웹사이트가 자동 배포되지는 않습니다.

## 이미지

소개 페이지 사진형 이미지는 AI로 생성한 서비스 소개용 이미지이며 실제 군산 현장 사진이 아닙니다. 생성 방법과 프롬프트는 `public/assets/IMAGE_NOTES.txt`, `public/assets/neighborhood-overview-prompt.txt`에 기록했습니다.
