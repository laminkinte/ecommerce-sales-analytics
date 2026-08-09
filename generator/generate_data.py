"""
E-Commerce Sales Analytics — Synthetic Data Generator
================================================

Generates a realistic synthetic dataset for a Nigeria-focused, multi-vendor,
cash-on-delivery (COD) e-commerce marketplace (modeled after E-Commerce Marketplace),
then computes the aggregated analytics feeding the dashboard:

  - Sales funnel (product view -> cart -> order -> COD confirmed -> shipped
    -> delivered -> returned)
  - Monthly revenue / order trend
  - Cohort retention (signup-month cohorts, order activity over time)
  - RFM customer segmentation (Recency, Frequency, Monetary)
  - Geographic performance by Nigerian region/state
  - Vendor leaderboard
  - Category / product performance

Raw transactional data is written to data/ for engineering credibility;
the dashboard itself consumes the pre-aggregated dashboard_data.json so it
can run standalone with zero backend.

Usage:
    python generate_data.py
"""

import os
import random
from datetime import date, datetime, timedelta

import numpy as np
import pandas as pd

random.seed(7)
np.random.seed(7)

OUT_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
os.makedirs(OUT_DIR, exist_ok=True)

# ---------------------------------------------------------------------------
# Reference data
# ---------------------------------------------------------------------------
REGIONS = {
    "South West":    {"states": ["Lagos", "Ogun", "Oyo", "Osun", "Ondo", "Ekiti"], "weight": 0.38},
    "South South":   {"states": ["Rivers", "Delta", "Akwa Ibom", "Cross River"],   "weight": 0.14},
    "South East":    {"states": ["Anambra", "Enugu", "Imo", "Abia"],               "weight": 0.12},
    "North Central": {"states": ["Abuja (FCT)", "Niger", "Kwara", "Plateau"],      "weight": 0.18},
    "North West":    {"states": ["Kano", "Kaduna", "Sokoto", "Katsina"],           "weight": 0.13},
    "North East":    {"states": ["Bauchi", "Borno", "Gombe", "Adamawa"],           "weight": 0.05},
}

CATEGORIES = {
    "Fashion & Apparel":      {"weight": 0.26, "aov": 12500},
    "Phones & Accessories":   {"weight": 0.20, "aov": 34000},
    "Beauty & Personal Care": {"weight": 0.17, "aov": 9800},
    "Home & Living":          {"weight": 0.14, "aov": 21000},
    "Electronics":            {"weight": 0.12, "aov": 45000},
    "Groceries & Foodstuff":  {"weight": 0.11, "aov": 7500},
}

ACQUISITION_CHANNELS = {
    "Instagram": 0.34, "WhatsApp referral": 0.24, "TikTok": 0.18,
    "Google search": 0.14, "Word of mouth": 0.10,
}

N_VENDORS = 85
N_CUSTOMERS = 9000
SIGNUP_MONTHS = pd.date_range("2026-01-01", "2026-06-01", freq="MS")
SIM_END = date(2026, 7, 31)


def weighted_choice(d):
    return random.choices(list(d.keys()), weights=list(d.values()), k=1)[0]


# ---------------------------------------------------------------------------
# 1. Vendors
# ---------------------------------------------------------------------------
def generate_vendors(n):
    rows = []
    for i in range(n):
        region = weighted_choice({k: v["weight"] for k, v in REGIONS.items()})
        state = random.choice(REGIONS[region]["states"])
        category = weighted_choice({k: v["weight"] for k, v in CATEGORIES.items()})
        rows.append({
            "vendor_id": f"VND{i:04d}",
            "vendor_name": f"{category.split(' ')[0]} Hub {i:03d}",
            "category": category,
            "region": region,
            "state": state,
            "join_date": (date(2025, 6, 1) + timedelta(days=random.randint(0, 300))).isoformat(),
            "rating": round(np.clip(np.random.normal(4.3, 0.4), 2.5, 5.0), 1),
        })
    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 2. Customers (with signup cohort month)
# ---------------------------------------------------------------------------
def generate_customers(n):
    rows = []
    month_weights = [0.12, 0.14, 0.16, 0.17, 0.19, 0.22]
    for i in range(n):
        region = weighted_choice({k: v["weight"] for k, v in REGIONS.items()})
        state = random.choice(REGIONS[region]["states"])
        signup_month = random.choices(SIGNUP_MONTHS, weights=month_weights, k=1)[0]
        signup_date = signup_month + timedelta(days=random.randint(0, 27))
        rows.append({
            "customer_id": f"CUS{i:05d}",
            "region": region,
            "state": state,
            "signup_month": signup_month.strftime("%Y-%m"),
            "signup_date": signup_date.date().isoformat(),
            "acquisition_channel": weighted_choice(ACQUISITION_CHANNELS),
        })
    return pd.DataFrame(rows)


# ---------------------------------------------------------------------------
# 3. Orders (funnel-aware) — each order carries how far it got in the funnel
# ---------------------------------------------------------------------------
def generate_orders(customers_df, vendors_df):
    rows = []
    order_id = 0
    for _, cust in customers_df.iterrows():
        signup = datetime.strptime(cust["signup_date"], "%Y-%m-%d").date()
        n_orders = np.random.poisson(1.6) if random.random() < 0.85 else np.random.poisson(0.3)

        for _ in range(n_orders):
            days_after_signup = int(np.random.exponential(45))
            order_date = signup + timedelta(days=min(days_after_signup, (SIM_END - signup).days))
            if order_date > SIM_END:
                continue

            category = weighted_choice({k: v["weight"] for k, v in CATEGORIES.items()})
            cat_vendors = vendors_df[vendors_df["category"] == category]
            vendor = cat_vendors.sample(1).iloc[0] if len(cat_vendors) else vendors_df.sample(1).iloc[0]

            base_aov = CATEGORIES[category]["aov"]
            amount = round(max(1500, np.random.gamma(4, base_aov / 4)), 2)

            # funnel drop-off probabilities (COD confirmation is the big cliff)
            reached_order = random.random() < 0.62
            reached_cod_confirmed = reached_order and random.random() < 0.71
            reached_shipped = reached_cod_confirmed and random.random() < 0.96
            reached_delivered = reached_shipped and random.random() < 0.93
            returned = reached_delivered and random.random() < 0.045

            if reached_order:
                order_id += 1
                delivery_days = int(np.clip(np.random.normal(4.5, 1.8), 1, 14))
                rows.append({
                    "order_id": f"ORD{order_id:06d}",
                    "customer_id": cust["customer_id"],
                    "vendor_id": vendor["vendor_id"],
                    "category": category,
                    "region": cust["region"],
                    "state": cust["state"],
                    "order_date": order_date.isoformat(),
                    "signup_month": cust["signup_month"],
                    "amount": amount,
                    "cod_confirmed": reached_cod_confirmed,
                    "shipped": reached_shipped,
                    "delivered": reached_delivered,
                    "returned": returned,
                    "delivery_days": delivery_days if reached_delivered else None,
                })
    return pd.DataFrame(rows)


def main():
    print("Generating vendors...")
    vendors = generate_vendors(N_VENDORS)
    print("Generating customers...")
    customers = generate_customers(N_CUSTOMERS)
    print("Generating orders (funnel-aware)...")
    orders = generate_orders(customers, vendors)
    print(f"  {len(orders):,} orders placed")

    vendors.to_csv(os.path.join(OUT_DIR, "vendors.csv"), index=False)
    customers.to_csv(os.path.join(OUT_DIR, "customers.csv"), index=False)
    orders.to_csv(os.path.join(OUT_DIR, "orders.csv.gz"), index=False, compression="gzip")

    print("Raw files written to data/. Run compute_analytics.py next.")


if __name__ == "__main__":
    main()
