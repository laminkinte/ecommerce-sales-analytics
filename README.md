# E-Commerce Sales Analytics

An interactive, concept-rich Streamlit dashboard for a Nigeria-focused,
multi-vendor, cash-on-delivery (COD) e-commerce marketplace. Built to show
the full data-analyst toolkit — funnel analysis, cohort retention, RFM
segmentation, geographic and vendor performance — in one polished,
explorable interface rather than a stack of static charts.

Every chart ships with a **"💡 What is this?"** expander, so the dashboard
teaches the underlying analytics concept as you use it — useful both as a
portfolio piece and as a way to walk a non-technical stakeholder through
*why* a metric matters, not just what it says.

## What's inside

```
ecommerce-sales-analytics/
├── generator/
│   ├── generate_data.py        synthetic vendors/customers/orders generator
│   └── compute_analytics.py    computes every aggregate the dashboard uses
├── data/                       generated CSVs + dashboard_data.json
├── dashboard/
│   ├── app.py                  the Streamlit dashboard
│   └── theme.py                design tokens + custom CSS
└── requirements.txt
```

## Concepts covered (and explained in-app)

| Page | Concept | What it answers |
|---|---|---|
| **Overview** | KPI rollups, revenue trend | Is the business growing month over month? |
| **Sales Funnel** | Funnel / conversion analysis | Where do buyers drop off — and why is COD confirmation the real bottleneck, not checkout? |
| **Cohort Retention** | Cohort analysis (signup-month cohorts) | Do customers come back, or is this all one-time buyers? |
| **RFM Segments** | RFM (Recency/Frequency/Monetary) segmentation | Who are the Champions worth rewarding vs. the At-Risk customers worth a win-back campaign? |
| **Geography** | Regional performance breakdown | Which regions drive revenue, and where does COD confirmation lag (a logistics signal)? |
| **Vendors** | Leaderboard + fulfillment rate | Which vendors earn the most — and which have a fulfillment problem hiding behind good revenue? |
| **Categories** | Category / AOV mix | Which categories drive order volume vs. order value? |

## Why cash-on-delivery changes the funnel

Most e-commerce funnel templates end at "checkout." In a COD marketplace,
checkout isn't payment — it's a promise. The real conversion cliff is the
**COD confirmation call**, where an agent verifies the buyer still wants
the item before a vendor ships it. This dataset is built around that
reality: ~62% of carts become orders, but only ~71% of those orders
survive COD confirmation. That single step is where most of the funnel's
value is won or lost.

## Quickstart

```bash
pip install -r requirements.txt

# (optional) regenerate the synthetic dataset — dashboard_data.json is
# already included, so this step isn't required to run the dashboard
cd generator
python generate_data.py
python compute_analytics.py

# launch the dashboard
cd ../dashboard
streamlit run app.py
```

## Design notes

Built with a distinct visual identity rather than Streamlit's default
theme: a near-black deep-green base evoking cash and the Nigerian naira,
warm gold reserved specifically for the COD-confirmation step (it's the
highest-stakes moment in the funnel), and a scrolling "market pulse"
ticker of top vendors/categories as the signature element — a nod to the
energy of an actual marketplace rather than a static corporate BI look.
All custom CSS lives in `dashboard/theme.py`, separate from chart logic.

Verified to run cleanly with Streamlit's `AppTest` framework across all
seven pages before shipping — no exceptions, no deprecation warnings.

## Stack

Streamlit · Plotly · Python (pandas, numpy) for data generation
