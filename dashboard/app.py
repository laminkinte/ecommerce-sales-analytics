"""
E-Commerce Sales Analytics — Interactive Streamlit Dashboard
================================================================

A concept-rich analytics dashboard for a cash-on-delivery (COD)
e-commerce marketplace: sales funnel, cohort retention, RFM
segmentation, geographic performance, vendor leaderboard, and
category mix — each with a plain-language explainer built in.

Run:
    pip install -r ../requirements.txt
    streamlit run app.py
"""

import json
import os

import pandas as pd
import plotly.graph_objects as go
import plotly.express as px
import streamlit as st

from theme import COLORS, CATEGORY_COLORS, REGION_COLORS, SEGMENT_COLORS, PLOTLY_LAYOUT_DEFAULTS, CUSTOM_CSS

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "dashboard_data.json")

st.set_page_config(
    page_title="E-Commerce Sales Analytics",
    page_icon="🛒",
    layout="wide",
    initial_sidebar_state="expanded",
)
st.markdown(CUSTOM_CSS, unsafe_allow_html=True)


# ---------------------------------------------------------------------------
# Data loading
# ---------------------------------------------------------------------------
@st.cache_data
def load_data():
    with open(DATA_PATH) as f:
        return json.load(f)


DATA = load_data()


# ---------------------------------------------------------------------------
# Formatting helpers
# ---------------------------------------------------------------------------
def fmt_naira(n):
    return f"₦{n:,.0f}"


def fmt_naira_short(n):
    if n >= 1_000_000:
        return f"₦{n / 1_000_000:.1f}M"
    if n >= 1_000:
        return f"₦{n / 1_000:.0f}K"
    return f"₦{n:.0f}"


def fmt_pct(n):
    return f"{n * 100:.1f}%"


def section_header(eyebrow, title, explainer=None):
    st.markdown(f'<div class="eyebrow">{eyebrow}</div>', unsafe_allow_html=True)
    st.markdown(f"### {title}")
    if explainer:
        with st.expander("💡 What is this?"):
            st.markdown(f'<div class="explainer">{explainer}</div>', unsafe_allow_html=True)
    st.write("")


def apply_layout(fig, height=320, **kwargs):
    layout = {**PLOTLY_LAYOUT_DEFAULTS, "height": height, **kwargs}
    fig.update_layout(**layout)
    return fig


# ---------------------------------------------------------------------------
# Sidebar navigation
# ---------------------------------------------------------------------------
with st.sidebar:
    st.markdown(
        f"""
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:24px;">
            <div style="width:34px;height:34px;border-radius:9px;background:{COLORS['green']};
                        display:flex;align-items:center;justify-content:center;
                        font-family:'Space Grotesk',sans-serif;font-weight:700;color:#06120A;">
                E
            </div>
            <div>
                <div style="font-family:'Space Grotesk',sans-serif;font-weight:600;
                            color:{COLORS['text']};font-size:0.95rem;">E-Commerce</div>
                <div style="font-family:'IBM Plex Mono',monospace;font-size:0.65rem;
                            color:{COLORS['muted']};">Sales Analytics</div>
            </div>
        </div>
        """,
        unsafe_allow_html=True,
    )

    page = st.radio(
        "Navigate",
        ["Overview", "Sales Funnel", "Cohort Retention", "RFM Segments", "Geography", "Vendors", "Categories"],
        label_visibility="collapsed",
    )

    st.markdown("---")
    st.markdown(
        f'<div style="font-family:\'IBM Plex Mono\',monospace;font-size:0.68rem;color:{COLORS["muted"]};">'
        f'Synthetic data · generated {DATA["meta"]["generated_at"]}</div>',
        unsafe_allow_html=True,
    )


# ---------------------------------------------------------------------------
# Market pulse ticker (signature element)
# ---------------------------------------------------------------------------
def render_ticker():
    top_vendors = sorted(DATA["vendors"], key=lambda v: -v["revenue"])[:6]
    top_cats = DATA["categories"][:4]
    items = [f"{v['vendor_name']} · {fmt_naira_short(v['revenue'])} · {v['category']}" for v in top_vendors]
    items += [f"{c['category']} trending · {fmt_naira_short(c['revenue'])} this period" for c in top_cats]
    doubled = items + items
    spans = "".join(f'<span><span class="ticker-dot">●</span> {t}</span>' for t in doubled)
    st.markdown(
        f'<div class="ticker-wrap"><div class="ticker-move">{spans}</div></div>',
        unsafe_allow_html=True,
    )


render_ticker()


# ---------------------------------------------------------------------------
# OVERVIEW
# ---------------------------------------------------------------------------
if page == "Overview":
    meta = DATA["meta"]
    section_header(
        "At a glance", "Business overview",
        "Core KPIs for the marketplace: gross revenue from delivered orders, total orders placed "
        "across the funnel, active vendor count, and registered customers. These roll up every "
        "other page in this dashboard."
    )

    c1, c2, c3, c4 = st.columns(4)
    c1.metric("Revenue (delivered)", fmt_naira_short(meta["total_revenue"]), fmt_naira(meta["total_revenue"]))
    c2.metric("Orders placed", f"{meta['total_orders']:,}", f"{fmt_pct(DATA['funnel']['cod_confirm_rate'])} COD confirmed")
    c3.metric("Active vendors", meta["total_vendors"])
    c4.metric("Registered customers", f"{meta['total_customers']:,}", f"{DATA['rfm']['total_customers_with_orders']:,} have ordered")

    st.write("")
    trend_df = pd.DataFrame(DATA["monthly_trend"])
    fig = go.Figure()
    fig.add_trace(go.Scatter(
        x=trend_df["month"], y=trend_df["revenue"], mode="lines", fill="tozeroy",
        line=dict(color=COLORS["green"], width=2.5),
        fillcolor="rgba(22,193,105,0.15)",
        name="Revenue",
        hovertemplate="%{x}<br>₦%{y:,.0f}<extra></extra>",
    ))
    fig.update_xaxes(showgrid=False, tickfont=dict(family="IBM Plex Mono", size=11))
    fig.update_yaxes(showgrid=True, gridcolor=COLORS["border"], tickformat="~s", tickprefix="₦")
    apply_layout(fig, height=300, title="Monthly revenue trend")
    st.plotly_chart(fig, width='stretch')

    col1, col2 = st.columns(2)
    with col1:
        st.markdown("**Revenue by category**")
        cat_df = pd.DataFrame(DATA["categories"])
        fig = go.Figure(go.Pie(
            labels=cat_df["category"], values=cat_df["revenue"], hole=0.55,
            marker=dict(colors=CATEGORY_COLORS, line=dict(color=COLORS["bg"], width=2)),
            hovertemplate="%{label}<br>₦%{value:,.0f}<extra></extra>",
        ))
        apply_layout(fig, height=320, showlegend=True, legend=dict(orientation="h", y=-0.15, font=dict(color=COLORS["muted"], size=10)))
        st.plotly_chart(fig, width='stretch')

    with col2:
        st.markdown("**Revenue by region**")
        geo_df = pd.DataFrame(DATA["geography"]).sort_values("revenue")
        fig = go.Figure(go.Bar(
            x=geo_df["revenue"], y=geo_df["region"], orientation="h",
            marker=dict(color=REGION_COLORS[:len(geo_df)][::-1]),
            hovertemplate="%{y}<br>₦%{x:,.0f}<extra></extra>",
        ))
        fig.update_xaxes(showgrid=True, gridcolor=COLORS["border"], tickformat="~s", tickprefix="₦")
        fig.update_yaxes(showgrid=False)
        apply_layout(fig, height=320)
        st.plotly_chart(fig, width='stretch')


# ---------------------------------------------------------------------------
# SALES FUNNEL
# ---------------------------------------------------------------------------
elif page == "Sales Funnel":
    funnel = DATA["funnel"]
    section_header(
        "Conversion", "Sales funnel & COD confirmation",
        "A <strong>sales funnel</strong> tracks how many customers make it through each step of a "
        "purchase, so you can see exactly where they drop off. In a cash-on-delivery (COD) marketplace, "
        "the single biggest cliff isn't checkout — it's the <strong>COD confirmation call</strong>, "
        "where a phone agent confirms the buyer still wants the item before it ships. Buyers who ordered "
        "on impulse or can no longer be reached fall out here. Watching this rate over time tells you "
        "whether your confirmation process, not your product, is the growth bottleneck."
    )

    stages = funnel["stages"]
    fig = go.Figure(go.Funnel(
        y=[s["stage"] for s in stages],
        x=[s["count"] for s in stages],
        textposition="inside",
        textinfo="value+percent initial",
        marker=dict(color=[COLORS["green_dim"], COLORS["green_dim"], COLORS["green_dim"],
                            COLORS["gold"], COLORS["green_dim"], COLORS["green"]]),
        connector=dict(line=dict(color=COLORS["border"], width=1)),
    ))
    apply_layout(fig, height=420)
    st.plotly_chart(fig, width='stretch')

    c1, c2, c3 = st.columns(3)
    c1.metric("COD confirmation rate", fmt_pct(funnel["cod_confirm_rate"]), "of orders placed")
    c2.metric("Delivery success rate", fmt_pct(funnel["delivery_success_rate"]), "of COD-confirmed orders")
    c3.metric("Return rate", fmt_pct(funnel["return_rate"]), f"{funnel['returned']:,} orders returned")


# ---------------------------------------------------------------------------
# COHORT RETENTION
# ---------------------------------------------------------------------------
elif page == "Cohort Retention":
    section_header(
        "Retention", "Cohort retention",
        "A <strong>cohort</strong> groups customers by the month they signed up. Reading across a row "
        "shows what share of that signup group placed another order 1, 2, 3+ months later — this is the "
        "clearest way to see whether the business creates repeat buyers or just one-time trial purchases. "
        "Brighter cells mean more of that cohort was still active that month. A row that fades fast means "
        "acquisition brought in low-intent buyers; a row that stays warm means retention is working."
    )

    cohorts = DATA["cohorts"]
    months = [f"M{i}" for i in range(6)]
    z = [c["retention"] for c in cohorts]
    y_labels = [f"{c['cohort']} ({c['size']:,})" for c in cohorts]

    text = [[f"{v * 100:.0f}%" if v is not None else "" for v in row] for row in z]
    z_clean = [[v if v is not None else None for v in row] for row in z]

    fig = go.Figure(go.Heatmap(
        z=z_clean, x=months, y=y_labels, text=text, texttemplate="%{text}",
        colorscale=[[0, COLORS["surface_elevated"]], [1, COLORS["green"]]],
        zmin=0, zmax=0.3,
        showscale=False,
        hovertemplate="%{y}<br>%{x}: %{z:.1%}<extra></extra>",
        xgap=4, ygap=4,
    ))
    fig.update_xaxes(side="top", showgrid=False, tickfont=dict(family="IBM Plex Mono"))
    fig.update_yaxes(showgrid=False, tickfont=dict(family="IBM Plex Mono", size=11))
    apply_layout(fig, height=340)
    st.plotly_chart(fig, width='stretch')


# ---------------------------------------------------------------------------
# RFM SEGMENTS
# ---------------------------------------------------------------------------
elif page == "RFM Segments":
    section_header(
        "Segmentation", "RFM customer segments",
        "<strong>RFM</strong> scores every customer on three axes: <strong>Recency</strong> (days since "
        "their last order — lower is better), <strong>Frequency</strong> (how many orders they've placed), "
        "and <strong>Monetary</strong> value (total spend). Customers are ranked into quintiles on each "
        "axis, then grouped into segments like <em>Champions</em> (recent, frequent, high-spend) or "
        "<em>At Risk</em> (used to buy often, haven't in a while). This turns 'who are our customers' "
        "into a targeting list — Champions deserve loyalty perks, At Risk customers need a win-back "
        "campaign before they become Lost."
    )

    segments = DATA["rfm"]["segments"]
    cols = st.columns(len(segments))
    for col, s in zip(cols, segments):
        color = SEGMENT_COLORS.get(s["segment"], COLORS["muted"])
        col.markdown(
            f"""
            <div class="seg-card">
                <div class="seg-title"><span class="seg-dot" style="background:{color};"></span>{s['segment']}</div>
                <div class="seg-value">{s['customers']:,}</div>
                <div class="seg-sub">avg {fmt_naira_short(s['avg_monetary'])} · {s['avg_frequency']}x · {s['avg_recency']:.0f}d ago</div>
            </div>
            """,
            unsafe_allow_html=True,
        )

    st.write("")
    scatter_df = pd.DataFrame(DATA["rfm"]["scatter"])
    fig = px.scatter(
        scatter_df, x="recency_days", y="frequency", size="monetary", color="segment",
        color_discrete_map=SEGMENT_COLORS,
        size_max=32, opacity=0.7,
        hover_data={"monetary": ":,.0f", "recency_days": True, "frequency": True, "segment": True},
    )
    fig.update_xaxes(title="Recency (days since last order) →", showgrid=True, gridcolor=COLORS["border"])
    fig.update_yaxes(title="Frequency (orders)", showgrid=True, gridcolor=COLORS["border"])
    apply_layout(fig, height=420, legend=dict(orientation="h", y=-0.2, font=dict(color=COLORS["muted"])))
    st.plotly_chart(fig, width='stretch')


# ---------------------------------------------------------------------------
# GEOGRAPHY
# ---------------------------------------------------------------------------
elif page == "Geography":
    section_header(
        "Regional performance", "Geography",
        "Revenue, order volume, and COD confirmation rate broken out by Nigerian region. Confirmation "
        "rate varies regionally — a persistently low rate in one region often points to a logistics or "
        "call-center coverage gap there, not a demand problem."
    )

    geo_df = pd.DataFrame(DATA["geography"]).sort_values("revenue", ascending=False)
    max_rev = geo_df["revenue"].max()

    for i, row in geo_df.iterrows():
        color = REGION_COLORS[list(geo_df.index).index(i) % len(REGION_COLORS)]
        pct = row["revenue"] / max_rev * 100
        confirm_color = COLORS["green"] if row["cod_confirm_rate"] >= 0.7 else COLORS["coral"]
        st.markdown(
            f"""
            <div style="background:{COLORS['surface']};border:1px solid {COLORS['border']};
                        border-radius:14px;padding:14px 18px;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                    <div style="display:flex;align-items:center;gap:8px;">
                        <span style="width:10px;height:10px;border-radius:50%;background:{color};display:inline-block;"></span>
                        <span style="font-family:'Inter',sans-serif;color:{COLORS['text']};font-size:0.9rem;">{row['region']}</span>
                    </div>
                    <div style="font-family:'IBM Plex Mono',monospace;font-size:0.75rem;color:{COLORS['muted']};display:flex;gap:16px;">
                        <span>{row['orders']:,} orders</span>
                        <span style="color:{COLORS['text']};">{fmt_naira(row['revenue'])}</span>
                        <span style="color:{confirm_color};">{fmt_pct(row['cod_confirm_rate'])} COD confirm</span>
                    </div>
                </div>
                <div style="height:6px;border-radius:3px;background:{COLORS['surface_elevated']};overflow:hidden;">
                    <div style="height:100%;width:{pct}%;background:{color};border-radius:3px;"></div>
                </div>
            </div>
            """,
            unsafe_allow_html=True,
        )


# ---------------------------------------------------------------------------
# VENDORS
# ---------------------------------------------------------------------------
elif page == "Vendors":
    section_header(
        "Leaderboard", "Top vendors",
        "Ranked by revenue from delivered orders. Fulfillment rate is the share of that vendor's placed "
        "orders that made it all the way to delivery — a high-revenue vendor with a low fulfillment rate "
        "is a stockout or quality-control risk worth a closer look."
    )

    vendors_df = pd.DataFrame(DATA["vendors"]).sort_values("revenue", ascending=False)

    fig = go.Figure(go.Bar(
        x=vendors_df["vendor_name"], y=vendors_df["revenue"],
        marker=dict(
            color=vendors_df["fulfillment_rate"],
            colorscale=[[0, COLORS["coral"]], [0.5, COLORS["gold"]], [1, COLORS["green"]]],
            cmin=0.4, cmax=1.0,
            colorbar=dict(title="Fulfillment", tickformat=".0%", tickfont=dict(color=COLORS["muted"])),
        ),
        hovertemplate="%{x}<br>₦%{y:,.0f}<extra></extra>",
    ))
    fig.update_xaxes(showgrid=False, tickangle=-45, tickfont=dict(size=9))
    fig.update_yaxes(showgrid=True, gridcolor=COLORS["border"], tickformat="~s", tickprefix="₦")
    apply_layout(fig, height=380, title="Top 12 vendors by revenue (color = fulfillment rate)")
    st.plotly_chart(fig, width='stretch')

    display_df = vendors_df[["vendor_name", "category", "region", "orders", "revenue", "fulfillment_rate", "rating"]].copy()
    display_df.columns = ["Vendor", "Category", "Region", "Orders", "Revenue", "Fulfillment", "Rating"]
    display_df["Revenue"] = display_df["Revenue"].apply(fmt_naira_short)
    display_df["Fulfillment"] = display_df["Fulfillment"].apply(fmt_pct)
    display_df["Rating"] = display_df["Rating"].apply(lambda r: f"★ {r}")
    st.dataframe(display_df, width='stretch', hide_index=True)


# ---------------------------------------------------------------------------
# CATEGORIES
# ---------------------------------------------------------------------------
elif page == "Categories":
    section_header(
        "Product mix", "Category performance",
        "Revenue and average order value by product category. High AOV categories (Electronics, Phones) "
        "drive revenue per order; high-frequency categories (Fashion, Beauty) drive repeat visits — a "
        "healthy marketplace needs both."
    )

    cat_df = pd.DataFrame(DATA["categories"]).sort_values("revenue", ascending=False)

    fig = go.Figure(go.Bar(
        x=cat_df["revenue"], y=cat_df["category"], orientation="h",
        marker=dict(color=CATEGORY_COLORS[:len(cat_df)]),
        text=cat_df["orders"].apply(lambda o: f"{o:,} orders"),
        textposition="outside",
        textfont=dict(color=COLORS["muted"], size=10),
        hovertemplate="%{y}<br>₦%{x:,.0f}<extra></extra>",
    ))
    fig.update_xaxes(showgrid=True, gridcolor=COLORS["border"], tickformat="~s", tickprefix="₦")
    fig.update_yaxes(showgrid=False, autorange="reversed")
    apply_layout(fig, height=340)
    st.plotly_chart(fig, width='stretch')

    cols = st.columns(3)
    for i, row in cat_df.iterrows():
        color = CATEGORY_COLORS[list(cat_df.index).index(i) % len(CATEGORY_COLORS)]
        with cols[list(cat_df.index).index(i) % 3]:
            st.markdown(
                f"""
                <div class="seg-card" style="margin-bottom:14px;">
                    <div class="seg-title"><span class="seg-dot" style="background:{color};"></span>{row['category']}</div>
                    <div class="seg-value">{fmt_naira_short(row['revenue'])}</div>
                    <div class="seg-sub">AOV {fmt_naira_short(row['avg_order_value'])} · {row['orders']:,} orders</div>
                </div>
                """,
                unsafe_allow_html=True,
            )
