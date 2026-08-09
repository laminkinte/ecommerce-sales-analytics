"""
Shared design tokens and CSS injection for the E-Commerce Sales Analytics
dashboard. Keeping this separate from app.py so the visual system is easy
to tweak without touching chart logic.
"""

COLORS = {
    "bg": "#0A0F0D",
    "surface": "#111815",
    "surface_elevated": "#161F1B",
    "border": "#233029",
    "text": "#F2EFE9",
    "muted": "#8C978F",
    "green": "#16C169",
    "green_dim": "#0E7A43",
    "gold": "#E8A33D",
    "coral": "#E8654F",
    "teal": "#2FB6C4",
    "violet": "#8D7FE8",
}

CATEGORY_COLORS = [COLORS["green"], COLORS["gold"], COLORS["teal"], COLORS["coral"], COLORS["violet"], "#5FA8D3"]
REGION_COLORS = [COLORS["green"], COLORS["teal"], COLORS["gold"], COLORS["violet"], COLORS["coral"], "#5FA8D3"]
SEGMENT_COLORS = {
    "Champions": COLORS["green"],
    "Loyal Customers": COLORS["teal"],
    "Potential Loyalist": COLORS["gold"],
    "New Customers": COLORS["violet"],
    "At Risk": COLORS["coral"],
    "Lost": "#5A5F5C",
}

PLOTLY_LAYOUT_DEFAULTS = dict(
    paper_bgcolor="rgba(0,0,0,0)",
    plot_bgcolor="rgba(0,0,0,0)",
    font=dict(family="Inter, ui-sans-serif, sans-serif", color=COLORS["muted"], size=12),
    margin=dict(l=10, r=10, t=30, b=10),
    legend=dict(bgcolor="rgba(0,0,0,0)", font=dict(color=COLORS["muted"])),
    hoverlabel=dict(
        bgcolor=COLORS["surface_elevated"],
        bordercolor=COLORS["border"],
        font=dict(family="IBM Plex Mono, monospace", color=COLORS["text"]),
    ),
)

CUSTOM_CSS = f"""
<style>
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

html, body, [class*="css"] {{
    font-family: 'Inter', ui-sans-serif, system-ui, sans-serif;
}}

.stApp {{
    background-color: {COLORS['bg']};
}}

/* Sidebar */
section[data-testid="stSidebar"] {{
    background-color: {COLORS['surface']};
    border-right: 1px solid {COLORS['border']};
}}
section[data-testid="stSidebar"] .stRadio label {{
    font-family: 'Inter', sans-serif;
    color: {COLORS['muted']};
}}

/* Headings */
h1, h2, h3 {{
    font-family: 'Space Grotesk', ui-sans-serif, sans-serif !important;
    color: {COLORS['text']} !important;
}}

/* KPI metric cards */
div[data-testid="stMetric"] {{
    background-color: {COLORS['surface']};
    border: 1px solid {COLORS['border']};
    border-radius: 16px;
    padding: 16px 18px;
}}
div[data-testid="stMetricLabel"] {{
    color: {COLORS['muted']} !important;
    font-family: 'Inter', sans-serif !important;
    font-size: 0.78rem !important;
}}
div[data-testid="stMetricValue"] {{
    color: {COLORS['text']} !important;
    font-family: 'Space Grotesk', sans-serif !important;
}}
div[data-testid="stMetricDelta"] {{
    font-family: 'IBM Plex Mono', monospace !important;
}}

/* Eyebrow label */
.eyebrow {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.72rem;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: {COLORS['green']};
    margin-bottom: 2px;
}}

/* Explainer box */
.explainer {{
    background-color: {COLORS['surface_elevated']};
    border: 1px solid {COLORS['border']};
    border-radius: 12px;
    padding: 14px 18px;
    color: {COLORS['muted']};
    font-size: 0.88rem;
    line-height: 1.55;
    margin-bottom: 18px;
}}
.explainer strong {{ color: {COLORS['text']}; }}

/* Ticker */
.ticker-wrap {{
    overflow: hidden;
    background-color: {COLORS['surface_elevated']};
    border-top: 1px solid {COLORS['border']};
    border-bottom: 1px solid {COLORS['border']};
    padding: 8px 0;
    margin-bottom: 20px;
    white-space: nowrap;
}}
.ticker-move {{
    display: inline-block;
    animation: ticker 40s linear infinite;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.78rem;
    color: {COLORS['muted']};
}}
.ticker-move span {{ margin: 0 28px; }}
.ticker-dot {{ color: {COLORS['green']}; }}
@keyframes ticker {{
    from {{ transform: translateX(0); }}
    to {{ transform: translateX(-50%); }}
}}

/* Dataframe */
div[data-testid="stDataFrame"] {{
    border: 1px solid {COLORS['border']};
    border-radius: 12px;
    overflow: hidden;
}}

/* Tabs */
button[data-baseweb="tab"] {{
    font-family: 'Inter', sans-serif;
    color: {COLORS['muted']};
}}
button[data-baseweb="tab"][aria-selected="true"] {{
    color: {COLORS['green']} !important;
}}
div[data-baseweb="tab-highlight"] {{
    background-color: {COLORS['green']} !important;
}}

/* Segment / info cards */
.seg-card {{
    background-color: {COLORS['surface']};
    border: 1px solid {COLORS['border']};
    border-radius: 14px;
    padding: 14px 16px;
    height: 100%;
}}
.seg-title {{
    font-family: 'Inter', sans-serif;
    font-size: 0.85rem;
    color: {COLORS['text']};
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 6px;
}}
.seg-dot {{
    width: 9px; height: 9px; border-radius: 50%; display: inline-block;
}}
.seg-value {{
    font-family: 'Space Grotesk', sans-serif;
    font-size: 1.4rem;
    color: {COLORS['text']};
    font-weight: 600;
}}
.seg-sub {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 0.72rem;
    color: {COLORS['muted']};
    margin-top: 4px;
}}
</style>
"""
