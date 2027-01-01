"""Generates Shiwam's resume PDF from verified resume data styled in the editorial archive palette.
Run: python generate_resume.py
"""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen import canvas

OUT = Path(__file__).resolve().parent / "static" / "Shiwam_Resume.pdf"
OUT.parent.mkdir(parents=True, exist_ok=True)

INK = HexColor("#1E1E1E")
CORAL = HexColor("#B02D21")
GRAY = HexColor("#4A4A4A")
LINE = HexColor("#C4C7C7")

W, H = A4
M = 46
c = canvas.Canvas(str(OUT), pagesize=A4)
y = H - M


def ensure_space(needed=40):
    global y
    if y - needed < M:
        c.showPage()
        y = H - M


def text(t, size=9.5, font="Helvetica", color=INK, dy=12, x=M):
    global y
    ensure_space(dy + 4)
    y -= dy
    c.setFont(font, size)
    c.setFillColor(color)
    c.drawString(x, y, t)


def para(t, size=8.7, font="Helvetica", color=INK, leading=11.8, width=None, x=M):
    global y
    c.setFont(font, size)
    c.setFillColor(color)
    for ln in simpleSplit(t, font, size, width or (W - M - x)):
        ensure_space(leading + 2)
        y -= leading
        c.drawString(x, y, ln)


def heading(t):
    global y
    ensure_space(34)
    y -= 17
    c.setFont("Helvetica-Bold", 8.5)
    c.setFillColor(CORAL)
    c.drawString(M, y, t)
    y -= 4.5
    c.setStrokeColor(LINE)
    c.setLineWidth(0.7)
    c.line(M, y, W - M, y)
    y -= 2


def bullet(t):
    para(f"•  {t}", size=8.3, color=GRAY, leading=10.8, x=M + 6, width=W - 2 * M - 6)


text("SHIWAM", 24, "Times-Bold", INK, dy=0)
text("AI ENGINEER (GENAI / RAG)", 9.5, "Courier-Bold", CORAL, dy=14)
text("(+91) 6388679819  |  Delhi, India  |  shiwammaddheshiya@gmail.com", 8.2, "Helvetica", GRAY, dy=12)
text("github.com/shiwam-m  |  linkedin.com/in/shiwam-m", 8.2, "Helvetica", GRAY, dy=11)

heading("SUMMARY")
para(
    "AI/ML engineer (B.Tech CSE, AI/ML, 2026) working on Generative AI, agentic systems and RAG. Builds LLM applications "
    "with LangChain, LangGraph, FastAPI, PostgreSQL, Docker and vector databases. Most recently at Vspagy (May to Nov 2026), "
    "where I built a multi-tenant RAG platform for internal banking teams end to end, from data collection and cleaning to retrieval APIs.",
    size=8.4,
    leading=11.4,
)

heading("SKILLS")
for label, vals in [
    ("Languages", "Python, SQL, HTML/CSS"),
    ("Generative AI", "LangChain, LangGraph, RAG, AI Agents, Guardrails, MCP, Qdrant, Vector Databases"),
    ("AI/ML & Deep Learning", "TensorFlow, PyTorch, Keras, Scikit-learn, NumPy, Pandas, EDA, Feature Engineering"),
    ("Frameworks & Tools", "FastAPI, PostgreSQL, Streamlit, Docker, GitHub Actions, Postman, LangSmith, RAGAS"),
    ("Core Concepts", "Data Structures & Algorithms (DSA), REST APIs, Semantic Search, LLM Observability, Prompt Engineering"),
]:
    para(f"{label}: {vals}", size=8.2, color=INK, leading=10.8)

heading("TECHNICAL EXPERIENCE")
text("Vspagy — AI/ML Intern", 9.8, "Times-Bold", INK, dy=9)
text("May 2026 — Nov 2026", 8, "Courier", GRAY, dy=10.5)
for b in [
    "Designed and built a multi-tenant RAG platform end to end on FastAPI and PGVector for internal banking teams, with retrieval filtered by tenant, company and location.",
    "Built the full data pipeline: an async crawler (crawl4ai) to fetch banking and news data, plus cleaning and preparation for embedding. Batched ingestion removed timeouts on large PDFs.",
    "Added chunk-level update and delete logic to prevent duplicate vectors, and traced the whole pipeline with LangSmith.",
    "Shipped REST endpoints (/ask, /update-chunk, /crawl) with Pydantic validation for the frontend team.",
]:
    bullet(b)

text("Nimbusnext — Software Development Intern", 9.8, "Times-Bold", INK, dy=11)
text("Jul 2025 — Aug 2025", 8, "Courier", GRAY, dy=10.5)
for b in [
    "Built a multi-agent LLM system with LangChain and GPT-4, using DAG orchestration to break complex tasks into steps.",
    "Improved prompt relevance by 40% through custom RAG pipelines and system prompt tuning on domain-specific data.",
    "Deployed 5+ REST APIs with FastAPI to connect LLM backends to production frontends.",
    "Tuned vector search in ChromaDB to lower latency and improve grounding and answer accuracy.",
]:
    bullet(b)

heading("PROJECTS")
projects = [
    (
        "Enterprise Agentic RAG System",
        "LangGraph, FastAPI, Qdrant, NeMo Guardrails, Portkey, Jina AI, RAGAS",
        [
            "Built an agentic RAG pipeline in LangGraph with cyclic reasoning, multi-step planning nodes and persistent conversation memory.",
            "Added NeMo Guardrails to catch prompt injections, jailbreaks and out-of-domain queries before retrieval.",
            "Used Qdrant with Jina AI embeddings (1024-dim) for dense search and a Jina Reranker to filter out noisy context.",
            "Served from a FastAPI backend with Portkey gateway (OpenAI/Anthropic failover), Redis rate limiting and 6-metric RAGAS evaluation.",
        ],
    ),
    (
        "Sales AI — ML + GenAI Retail Intelligence Platform",
        "Python, FastAPI, React, TypeScript, Prophet, XGBoost, Azure OpenAI, Databricks, Docker, Azure",
        [
            "Built a retail sales forecasting platform with a FastAPI backend and React dashboard for product- and store-level forecasts and KPI monitoring using Prophet and XGBoost.",
            "Integrated Azure OpenAI to explain forecasts, analyze sales performance and recommend actions from the forecast data.",
            "Set up model retraining on Databricks using Databricks Asset Bundles.",
            "Containerized the services with Docker and pushed images to Azure Container Registry.",
        ],
    ),
    (
        "Hybrid Entity Resolution & NLP Pipeline",
        "Python, Llama 3.1 (Ollama), Multiprocessing, SQLite, Difflib",
        [
            "Built an entity extraction pipeline for complex Indian naming patterns, combining rule-based heuristics, token scoring and a local LLM fallback.",
            "Resolved 90%+ of edge cases with custom linguistic rules and an SQLite correction cache using fuzzy matching (difflib, 0.90 cutoff), cutting latency and cost.",
            "Used ProcessPoolExecutor to process chunks in parallel across CPU cores on large datasets.",
            "Added an Ollama (Llama 3.1) fallback with batched multiple-choice prompts, JSON validation and deterministic failovers.",
        ],
    ),
]
for title, stack, bullets in projects:
    text(title, 9.6, "Times-Bold", INK, dy=10)
    text(stack, 7.6, "Courier", CORAL, dy=9.5)
    for b in bullets:
        bullet(b)

heading("EDUCATION")
text("B.Tech in Computer Science and Engineering (AI/ML) — 2022 – 2026", 9.6, "Times-Bold", INK, dy=9)
para("KCC Institute of Technology & Management (KCC ITM), AKTU — Greater Noida, UP", 8.2, "Helvetica", GRAY, leading=10.8)

heading("LICENSES & CERTIFICATIONS")
text("AI Foundations — OpenAI", 9.1, "Times-Bold", INK, dy=9)
para("Issued Dec 2026 · Expires Jul 2027", 8, "Helvetica", GRAY, leading=10.5)
text("Java Web Development with AI — HCLTech", 9.1, "Times-Bold", INK, dy=8)
para("Issued Mar 2025 · Credential ID: NG-4.5-IT-01716-2023-V1-HCL", 8, "Helvetica", GRAY, leading=10.5)

c.setTitle("Shiwam — AI Engineer (GenAI / RAG) Resume")
c.save()
print(f"Resume written to {OUT}")
