# KOI Bid Dashboard

FastAPI + Next.js 기반의 KOICA 입찰 데이터 대시시보드 프로젝트

---

## 📁 프로젝트 구조

```
koi-bid-dashboard/
  backend/       # FastAPI 서버
    app/
    requirements.txt
    venv/        # 가상환경 (GitHub에는 올리지 않음)
  frontend/      # Next.js 프론트
    package.json
    node_modules/  # GitHub에는 올리지 않음
  .gitignore
  README.md
```

---

# 🚀 1. Backend (FastAPI)

## ▶ 설치 & 실행

### 1) 가상환경 생성 (Windows)

```bash
cd backend
python -m venv venv
```

### 2) 가상환경 활성화 (PowerShell)

```bash
.\venv\Scripts\Activate.ps1
```

### 3) 패키지 설치

```bash
pip install -r requirements.txt
```

### 4) 서버 실행

```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

---

## ▶ API 문서

| URL                                                          | 설명           |
| ------------------------------------------------------------ | ------------ |
| [http://localhost:8000/health](http://localhost:8000/health) | 서버 상태        |
| [http://localhost:8000/docs](http://localhost:8000/docs)     | Swagger UI   |
| [http://localhost:8000/redoc](http://localhost:8000/redoc)   | Redoc API 문서 |

---

# 💻 2. Frontend (Next.js)

## ▶ 설치 & 실행

### 1) 패키지 설치

```bash
cd frontend
npm install
```

### 2) 개발 서버 실행

```bash
npm run dev
```

### ▶ 접속 주소

```
http://localhost:3000
```

---

# 🔗 3. Backend ↔ Frontend 연동

### 로컬 개발용 환경변수 생성: `frontend/.env.local`

```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Next.js 에서 API 요청 예시:

```ts
const base = process.env.NEXT_PUBLIC_API_BASE_URL;

useEffect(() => {
  fetch(`${base}/stats`)
    .then(res => res.json())
    .then(console.log);
}, []);
```

---

# 🌐 4. GitHub 업로드 시 주의사항

### 반드시 제외해야 할 항목

* `backend/venv/`
* `frontend/node_modules/`
* `.env`, `.env.local`, `.env.*` 파일

### `.gitignore` 예시

```
backend/venv/
frontend/node_modules/
*.env
*.env.local

frontend/.next/
frontend/out/

.DS_Store
*.log
```

---

# ☁ ️ 5. 배포 요약 (EC2 + Vercel)

### ▶ Backend(FastAPI) → AWS EC2

1. EC2(Ubuntu) 생성
2. 레포 clone
3. venv + requirements 설치
4. uvicorn + systemd 서비스 구성
5. nginx reverse proxy 설정
6. (옵션) HTTPS (Let’s Encrypt)

### ▶ Frontend(Next.js) → Vercel

1. GitHub 레포 연결
2. Root Directory = `frontend/`
3. 환경변수 설정

   ```
   NEXT_PUBLIC_API_BASE_URL=http://YOUR_EC2_PUBLIC_IP
   ```
4. 자동 배포 완료

---

# 🧪 6. 로컬 개발 요약

FastAPI 실행 (터미널 1):

```bash
cd backend
.\venv\Scripts\Activate.ps1
uvicorn app.main:app --reload --port 8000
```

Next.js 실행 (터미널 2):

```bash
cd frontend
npm run dev
```

접속:

* Backend API: [http://localhost:8000/docs](http://localhost:8000/docs)
* Frontend 화면: [http://localhost:3000](http://localhost:3000)

---

# 📌 문의

GitHub Issues 또는 프로젝트 관리자를 통해 질문해주세요.
