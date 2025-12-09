from pydantic import BaseModel
from typing import List


class Bid(BaseModel):
    bid_id: int
    country: str
    budget_usd: float
    num_bidders: int
    winner: str
    year: int


class BidStats(BaseModel):
    total_bids: int
    avg_budget_usd: float
    avg_num_bidders: float
    top_countries: List[str]
