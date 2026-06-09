# 학원 노동법 Q&A — Vercel 배포 가이드

## 파일 구조
```
labor-law-app/
├── src/app/
│   ├── api/chat/route.js   ← 서버 API (API 키 여기서 사용, 외부 노출 없음)
│   ├── page.js             ← 프론트엔드 UI
│   └── layout.js           ← HTML 기본 틀
├── package.json
├── next.config.js
├── .gitignore
└── .env.local.example      ← API 키 설정 예시
```

---

## 배포 순서 (15분 내 완료)

### 1단계 — GitHub 업로드
1. https://github.com → 새 Repository 생성 (이름 예: `labor-law-qa`)
2. 이 폴더 전체를 업로드

### 2단계 — Vercel 연결
1. https://vercel.com 접속 → GitHub 계정으로 가입/로그인
2. "New Project" → 방금 만든 GitHub repo 선택
3. Framework: **Next.js** 자동 감지됨 → 그대로 Deploy 클릭

### 3단계 — API 키 등록 (⚠️ 중요)
Vercel 대시보드 → 해당 프로젝트 → **Settings → Environment Variables**

| Key | Value |
|-----|-------|
| `ANTHROPIC_API_KEY` | `sk-ant-...` (실제 키 입력) |

저장 후 → **Redeploy** 한 번 클릭

### 4단계 — 완료
`https://your-project.vercel.app` 주소로 접근 가능
→ 이 주소를 카카오톡, 블로그 등에 공유

---

## API 키 발급
https://console.anthropic.com → API Keys → Create Key

## 비용 참고
- Vercel 호스팅: **무료** (취미/소규모 프로젝트)
- Anthropic API: 사용량 기반 과금
  - claude-sonnet: 약 $3/백만 토큰 (입력 기준)
  - 하루 100건 기준 월 $2~5 수준

## 도메인 연결 (선택)
Vercel → Settings → Domains → 원하는 도메인 추가
예: `labor.hiqstudy.co.kr`
