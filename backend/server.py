import os
from pathlib import Path
from typing import List

from fastapi import APIRouter, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel

ROOT_DIR = Path(__file__).parent
RESUME_PDF = ROOT_DIR / "static" / "Shiwam_Resume.pdf"


class Project(BaseModel):
    id: str
    slug: str
    title: str
    category: str = "AI SYSTEMS"
    description: str
    tags: List[str] = []
    repo_url: str = ""
    details: List[str] = []


class Experience(BaseModel):
    id: str
    company: str
    role: str
    period: str
    location: str = ""
    bullets: List[str] = []
    tech: List[str] = []


PROJECTS = [
    Project(
        id="proj-0",
        slug="enterprise-agentic-rag",
        title="Enterprise Agentic RAG System",
        category="AGENTIC RAG",
        description="Agentic RAG pipeline in LangGraph with cyclic reasoning, NeMo Guardrails, Qdrant dense search + Jina Reranker, Portkey failover, and 6-metric RAGAS evaluation.",
        tags=["LangGraph", "FastAPI", "Qdrant", "NeMo Guardrails", "Portkey", "Jina AI", "RAGAS"],
        repo_url="https://github.com/shiwam-m",
        details=[
            "Built an agentic RAG pipeline in LangGraph with cyclic reasoning, multi-step planning nodes, and persistent conversation memory.",
            "Added NeMo Guardrails to catch prompt injections, jailbreaks, and out-of-domain queries before retrieval.",
            "Used Qdrant with Jina AI embeddings (1024-dim) for dense search and a Jina Reranker to filter out noisy context.",
            "Served from a FastAPI backend with Portkey gateway (automatic OpenAI/Anthropic failover), Redis rate limiting, and 6-metric RAGAS evaluation.",
        ],
    ),
    Project(
        id="proj-1",
        slug="sales-ai-retail",
        title="Sales AI — ML + GenAI Retail Intelligence Platform",
        category="ML + GENAI",
        description="Retail sales forecasting and KPI platform using Prophet, XGBoost, and Azure OpenAI narratives with automated Databricks retraining and Azure deployment.",
        tags=["Python", "FastAPI", "React", "TypeScript", "Prophet", "XGBoost", "Azure OpenAI", "Databricks", "Docker", "Azure"],
        repo_url="https://github.com/shiwam-m",
        details=[
            "Built a retail sales forecasting platform with a FastAPI backend and React dashboard for product- and store-level forecasts and KPI monitoring using Prophet and XGBoost.",
            "Integrated Azure OpenAI to explain forecasts, analyze sales performance, and recommend actions from the forecast data.",
            "Set up model retraining on Databricks using Databricks Asset Bundles.",
            "Containerized the services with Docker and pushed images to Azure Container Registry.",
        ],
    ),
    Project(
        id="proj-2",
        slug="hybrid-entity-resolution",
        title="Hybrid Entity Resolution & NLP Pipeline",
        category="NLP PIPELINE",
        description="High-throughput entity extraction pipeline for complex Indian naming patterns combining custom linguistic heuristics, fuzzy SQLite caching, and local Llama 3.1 fallback.",
        tags=["Python", "Llama 3.1 (Ollama)", "Multiprocessing", "SQLite", "Difflib"],
        repo_url="https://github.com/shiwam-m",
        details=[
            "Built an entity extraction pipeline for complex Indian naming patterns, combining rule-based heuristics, token scoring, and a local LLM fallback.",
            "Resolved 90%+ of edge cases with custom linguistic rules and an SQLite correction cache using fuzzy matching (difflib, 0.90 cutoff), cutting latency and cost.",
            "Used ProcessPoolExecutor to process chunks in parallel across CPU cores on large datasets.",
            "Added an Ollama (Llama 3.1) fallback with batched multiple-choice prompts, JSON validation, and deterministic failovers.",
        ],
    ),
]

EXPERIENCE = [
    Experience(
        id="exp-0",
        company="Vspagy",
        role="AI/ML Intern",
        period="May 2026 — Nov 2026",
        location="",
        bullets=[
            "Designed and built a multi-tenant RAG platform end to end on FastAPI and PGVector for internal banking teams, with retrieval filtered by tenant, company, and location.",
            "Built the full data pipeline: an async crawler (crawl4ai) to fetch banking and news data, plus cleaning and preparation for embedding. Batched ingestion removed timeouts on large PDFs.",
            "Added chunk-level update and delete logic to prevent duplicate vectors, and traced the whole pipeline with LangSmith.",
            "Shipped REST endpoints (/ask, /update-chunk, /crawl) with Pydantic validation for the frontend team.",
        ],
        tech=["FastAPI", "PGVector", "crawl4ai", "LangSmith", "Pydantic", "RAG"],
    ),
    Experience(
        id="exp-1",
        company="Nimbusnext",
        role="Software Development Intern",
        period="Jul 2025 — Aug 2025",
        location="",
        bullets=[
            "Built a multi-agent LLM system with LangChain and GPT-4, using DAG orchestration to break complex tasks into steps.",
            "Improved prompt relevance by 40% through custom RAG pipelines and system prompt tuning on domain-specific data.",
            "Deployed 5+ REST APIs with FastAPI to connect LLM backends to production frontends.",
            "Tuned vector search in ChromaDB to lower latency and improve grounding and answer accuracy.",
        ],
        tech=["LangChain", "GPT-4", "FastAPI", "ChromaDB", "RAG", "Multi-Agent"],
    ),
]

app = FastAPI(title="Shiwam Portfolio API")
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def health():
    return {"status": "ok", "service": "shiwam-portfolio"}


@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    return PROJECTS


@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    return EXPERIENCE


@api_router.get("/resume")
async def get_resume():
    if not RESUME_PDF.exists():
        raise HTTPException(status_code=404, detail="Resume PDF not found")
    return FileResponse(RESUME_PDF, media_type="application/pdf", filename="Shiwam_Resume.pdf")


app.include_router(api_router)

default_origins = ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"]
cors_env = os.environ.get("CORS_ORIGINS", "").strip()
allow_origins = [o.strip() for o in cors_env.split(",") if o.strip()] if cors_env else default_origins

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allow_origins,
    allow_methods=["GET"],
    allow_headers=["*"],
)
