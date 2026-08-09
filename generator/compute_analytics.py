"""
Compute all analytics aggregates consumed by the dashboard, and write a
single compact dashboard_data.json.

Concepts computed here (each explained in the dashboard UI itself):
  1. Sales funnel & COD confirmation drop-off
  2. Monthly revenue / order trend
  3. Cohort retention matrix (signup-month cohorts x months since signup)
  4. RFM segmentation (Recency, Frequency, Monetary -> customer segments)
  5. Geographic performance by region
  6. Vendor leaderboard
  7. Category / product mix

Usage:
    python compute_analytics.py
"""

import json
import os
from datetime import date

import numpy as np
import pandas as pd

DATA_DIR = os.path.join(os.path.dirname(__file__), "..", "data")
TODAY = date(2026, 7, 31)


def load():
    vendors = pd.read_csv(os.path.join(DATA_DIR, "vendors.csv"))
    customers = pd.read_csv(os.path.join(DATA_DIR, "customers.csv"), parse_dates=["signup_date"])
    orders = pd.read_csv(os.path.join(DATA_DIR, "orders.csv.gz"), parse_dates=["order_date"])
    return vendors, customers, orders


# ---------------------------------------------------------------------------
# 1. Funnel
# ---------------------------------------------------------------------------
def compute_funnel(orders):
    n_orders = len(orders)
    n_cod = orders["cod_confirmed"].sum()
    n_shipped = orders["shipped"].sum()
    n_delivered = orders["delivered"].sum()
    n_returned = orders["returned"].sum()

    # back out upstream funnel (view/cart) from known conversion assumptions
    n_cart = int(n_orders / 0.62)
    n_viewed = int(n_cart / 0.40)

    stages = [
        {"stage": "Product Viewed", "count": n_viewed},
        {"stage": "Added to Cart", "count": n_cart},
        {"stage": "Order Placed", "count": int(n_orders)},
        {"stage": "COD Confirmed", "count": int(n_cod)},
        {"stage": "Shipped", "count": int(n_shipped)},
        {"stage": "Delivered", "count": int(n_delivered)},
    ]
    return {
        "stages": stages,
        "returned": int(n_returned),
        "cod_confirm_rate": round(n_cod / n_orders, 4),
        "delivery_success_rate": round(n_delivered / n_cod, 4) if n_cod else 0,
        "return_rate": round(n_returned / n_delivered, 4) if n_delivered else 0,
    }


# ---------------------------------------------------------------------------
# 2. Monthly trend
# ---------------------------------------------------------------------------
def compute_monthly_trend(orders):
    delivered = orders[orders["delivered"]]
    delivered = delivered.copy()
    delivered["month"] = delivered["order_date"].dt.strftime("%Y-%m")
    monthly = delivered.groupby("month").agg(
        revenue=("amount", "sum"),
        orders=("order_id", "count"),
    ).reset_index()
    monthly["revenue"] = monthly["revenue"].round(0)
    monthly["aov"] = (monthly["revenue"] / monthly["orders"]).round(0)
    return monthly.to_dict(orient="records")


# ---------------------------------------------------------------------------
# 3. Cohort retention
# ---------------------------------------------------------------------------
def compute_cohorts(orders, customers):
    o = orders.merge(customers[["customer_id", "signup_month"]], on="customer_id", suffixes=("", "_c"))
    o["order_month"] = o["order_date"].dt.to_period("M")
    o["signup_period"] = pd.PeriodIndex(o["signup_month"], freq="M")
    o["months_since_signup"] = (o["order_month"] - o["signup_period"]).apply(lambda x: x.n)
    o = o[o["months_since_signup"] >= 0]

    cohort_sizes = customers.groupby("signup_month")["customer_id"].nunique()

    pivot = o.groupby(["signup_month", "months_since_signup"])["customer_id"].nunique().reset_index()
    months = sorted(customers["signup_month"].unique())
    max_offset = 6

    matrix = []
    for m in months:
        size = int(cohort_sizes.get(m, 0))
        row = {"cohort": m, "size": size, "retention": []}
        for offset in range(max_offset):
            match = pivot[(pivot["signup_month"] == m) & (pivot["months_since_signup"] == offset)]
            active = int(match["customer_id"].iloc[0]) if len(match) else 0
            pct = round(active / size, 4) if size else None
            row["retention"].append(pct)
        matrix.append(row)
    return matrix


# ---------------------------------------------------------------------------
# 4. RFM segmentation
# ---------------------------------------------------------------------------
def compute_rfm(orders, customers):
    delivered = orders[orders["delivered"]].copy()
    grp = delivered.groupby("customer_id").agg(
        last_order=("order_date", "max"),
        frequency=("order_id", "count"),
        monetary=("amount", "sum"),
    ).reset_index()
    grp["recency_days"] = (pd.Timestamp(TODAY) - grp["last_order"]).dt.days

    r_labels = [5, 4, 3, 2, 1]
    f_labels = [1, 2, 3, 4, 5]
    m_labels = [1, 2, 3, 4, 5]
    grp["R"] = pd.qcut(grp["recency_days"], 5, labels=r_labels, duplicates="drop").astype(int)
    grp["F"] = pd.qcut(grp["frequency"].rank(method="first"), 5, labels=f_labels, duplicates="drop").astype(int)
    grp["M"] = pd.qcut(grp["monetary"], 5, labels=m_labels, duplicates="drop").astype(int)
    grp["rfm_score"] = grp["R"] + grp["F"] + grp["M"]

    def segment(row):
        if row["R"] >= 4 and row["F"] >= 4:
            return "Champions"
        if row["R"] >= 3 and row["F"] >= 3:
            return "Loyal Customers"
        if row["R"] >= 4 and row["F"] <= 2:
            return "New Customers"
        if row["R"] <= 2 and row["F"] >= 3:
            return "At Risk"
        if row["R"] <= 2 and row["F"] <= 2 and row["M"] <= 2:
            return "Lost"
        return "Potential Loyalist"

    grp["segment"] = grp.apply(segment, axis=1)

    seg_summary = grp.groupby("segment").agg(
        customers=("customer_id", "count"),
        avg_monetary=("monetary", "mean"),
        avg_frequency=("frequency", "mean"),
        avg_recency=("recency_days", "mean"),
    ).reset_index()
    seg_summary[["avg_monetary", "avg_frequency", "avg_recency"]] = seg_summary[
        ["avg_monetary", "avg_frequency", "avg_recency"]
    ].round(1)

    # sample scatter points (capped for artifact size)
    sample = grp.sample(n=min(400, len(grp)), random_state=1)[
        ["customer_id", "recency_days", "frequency", "monetary", "segment"]
    ]

    return {
        "segments": seg_summary.to_dict(orient="records"),
        "scatter": sample.to_dict(orient="records"),
        "total_customers_with_orders": int(len(grp)),
    }


# ---------------------------------------------------------------------------
# 5. Geography
# ---------------------------------------------------------------------------
def compute_geography(orders):
    delivered = orders[orders["delivered"]]
    geo = delivered.groupby("region").agg(
        revenue=("amount", "sum"),
        orders=("order_id", "count"),
    ).reset_index()
    cod = orders.groupby("region").agg(
        placed=("order_id", "count"),
        confirmed=("cod_confirmed", "sum"),
    ).reset_index()
    cod["cod_confirm_rate"] = (cod["confirmed"] / cod["placed"]).round(4)
    merged = geo.merge(cod[["region", "cod_confirm_rate"]], on="region")
    merged["revenue"] = merged["revenue"].round(0)
    merged["avg_order_value"] = (merged["revenue"] / merged["orders"]).round(0)
    return merged.sort_values("revenue", ascending=False).to_dict(orient="records")


# ---------------------------------------------------------------------------
# 6. Vendor leaderboard
# ---------------------------------------------------------------------------
def compute_vendors(orders, vendors):
    delivered = orders[orders["delivered"]]
    vend = delivered.groupby("vendor_id").agg(
        revenue=("amount", "sum"),
        orders=("order_id", "count"),
    ).reset_index()
    all_orders_by_vendor = orders.groupby("vendor_id")["order_id"].count().reset_index(name="total_orders")
    vend = vend.merge(all_orders_by_vendor, on="vendor_id")
    vend["fulfillment_rate"] = (vend["orders"] / vend["total_orders"]).round(3)
    vend = vend.merge(vendors[["vendor_id", "vendor_name", "category", "region", "rating"]], on="vendor_id")
    vend["revenue"] = vend["revenue"].round(0)
    top = vend.sort_values("revenue", ascending=False).head(12)
    return top.to_dict(orient="records")


# ---------------------------------------------------------------------------
# 7. Category mix
# ---------------------------------------------------------------------------
def compute_categories(orders):
    delivered = orders[orders["delivered"]]
    cat = delivered.groupby("category").agg(
        revenue=("amount", "sum"),
        orders=("order_id", "count"),
    ).reset_index()
    cat["revenue"] = cat["revenue"].round(0)
    cat["avg_order_value"] = (cat["revenue"] / cat["orders"]).round(0)
    return cat.sort_values("revenue", ascending=False).to_dict(orient="records")


def main():
    vendors, customers, orders = load()

    dashboard_data = {
        "meta": {
            "generated_at": TODAY.isoformat(),
            "total_customers": int(len(customers)),
            "total_vendors": int(len(vendors)),
            "total_orders": int(len(orders)),
            "total_revenue": float(orders[orders["delivered"]]["amount"].sum().round(0)),
        },
        "funnel": compute_funnel(orders),
        "monthly_trend": compute_monthly_trend(orders),
        "cohorts": compute_cohorts(orders, customers),
        "rfm": compute_rfm(orders, customers),
        "geography": compute_geography(orders),
        "vendors": compute_vendors(orders, vendors),
        "categories": compute_categories(orders),
    }

    out_path = os.path.join(DATA_DIR, "dashboard_data.json")
    with open(out_path, "w") as f:
        json.dump(dashboard_data, f, indent=None, default=str)

    size_kb = os.path.getsize(out_path) / 1024
    print(f"Wrote {out_path} ({size_kb:.1f} KB)")
    print(f"Total revenue: NGN {dashboard_data['meta']['total_revenue']:,.0f}")
    print(f"COD confirm rate: {dashboard_data['funnel']['cod_confirm_rate']:.1%}")


if __name__ == "__main__":
    main()
