from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from statistics import mean
from collections import Counter

from .models import Bid, BidStats
from .fake_data import FAKE_BIDS

app = FastAPI(
    title="KOICA Bid Dashboard API",
    version="0.1.0",
)

# ✅ 추후 여기에 Vercel 프론트 도메인 넣기
origins = [
    "http://localhost:3000",              # 개발용
    "https://your-frontend.vercel.app",   # 실제 배포용 (나중에 바꾸기)
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/bids", response_model=List[Bid])
def list_bids():
    """
    전체 입찰 목록 조회 (더미 데이터)
    """
    return FAKE_BIDS


@app.get("/stats", response_model=BidStats)
def get_stats():
    """
    입찰 데이터 요약 통계:
    - 총 건수
    - 평균 예산
    - 평균 경쟁 업체 수
    - 공고 수 상위 국가들
    """
    total = len(FAKE_BIDS)
    avg_budget = mean(b.budget_usd for b in FAKE_BIDS)
    avg_bidders = mean(b.num_bidders for b in FAKE_BIDS)

    country_counts = Counter(b.country for b in FAKE_BIDS)
    top_countries = [c for c, _ in country_counts.most_common(3)]

    return BidStats(
        total_bids=total,
        avg_budget_usd=avg_budget,
        avg_num_bidders=avg_bidders,
        top_countries=top_countries,
    )
