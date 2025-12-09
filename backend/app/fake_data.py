from .models import Bid

FAKE_BIDS = [
    Bid(bid_id=1, country="Senegal", budget_usd=1500000, num_bidders=5, winner="Company A", year=2023),
    Bid(bid_id=2, country="Ethiopia", budget_usd=800000, num_bidders=3, winner="Company B", year=2023),
    Bid(bid_id=3, country="Kenya", budget_usd=1200000, num_bidders=7, winner="Company C", year=2024),
    Bid(bid_id=4, country="Senegal", budget_usd=500000, num_bidders=2, winner="Company A", year=2024),
    Bid(bid_id=5, country="Vietnam", budget_usd=900000, num_bidders=4, winner="Company D", year=2022),
]
