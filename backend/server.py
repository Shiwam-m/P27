import json
import logging
import os
from collections import defaultdict, deque
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from pathlib import Path
from typing import Annotated, List, Optional

from bson import ObjectId
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import (
    BaseModel,
    BeforeValidator,
    ConfigDict,
    EmailStr,
    Field,
    field_validator,
)

ROOT_DIR = Path(__file__).parent
DATA_DIR = ROOT_DIR / "data"
CONTACT_FALLBACK_FILE = DATA_DIR / "contact_messages.json"
RESUME_PDF = ROOT_DIR / "static" / "Shiwam_Resume.pdf"

load_dotenv(ROOT_DIR / ".env")

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Optional MongoDB configuration — falls back cleanly to seeded local JSON storage when unset
MONGO_URL = os.environ.get("MONGO_URL", "").strip()
DB_NAME = os.environ.get("DB_NAME", "shiwam_portfolio").strip()

mongo_client = None
db = None
use_mongo = False


def oid_to_str(v):
    if isinstance(v, ObjectId):
        return str(v)
    return v


PyObjectId = Annotated[str, BeforeValidator(oid_to_str)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")

    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls(**doc)

    def to_mongo(self) -> dict:
        dump = self.model_dump(by_alias=True, exclude_none=True)
        if dump.get("_id") is None:
            dump.pop("_id", None)
        return dump


class Project(BaseDocument):
    slug: str
    title: str
    category: str = "AI SYSTEMS"
    description: str
    tags: List[str] = []
    repo_url: str = ""
    details: List[str] = []


class Experience(BaseDocument):
    company: str
    role: str
    period: str
    location: str = ""
    bullets: List[str] = []
    tech: List[str] = []


class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    message: str
    website: str = ""  # honeypot field — real users never fill this

    @field_validator("name")
    @classmethod
    def clean_name(cls, v: str) -> str:
        v = v.strip()
        if not (2 <= len(v) <= 80):
            raise ValueError("Name must be between 2 and 80 characters")
        return v

    @field_validator("message")
    @classmethod
    def clean_message(cls, v: str) -> str:
        v = v.strip()
        if not (10 <= len(v) <= 2000):
            raise ValueError("Message must be between 10 and 2000 characters")
        return v


class ContactMessage(BaseDocument):
    name: str
    email: str
    message: str
    created_at: datetime


PROJECTS_SEED = [
    {
        "slug": "enterprise-agentic-rag",
        "title": "Enterprise Agentic RAG System",
        "category": "AGENTIC RAG",
        "description": "Agentic RAG pipeline in LangGraph with cyclic reasoning, NeMo Guardrails, Qdrant dense search + Jina Reranker, Portkey failover, and 6-metric RAGAS evaluation.",
        "tags": ["LangGraph", "FastAPI", "Qdrant", "NeMo Guardrails", "Portkey", "Jina AI", "RAGAS"],
        "repo_url": "https://github.com/shiwam-m",
        "details": [
            "Built an agentic RAG pipeline in LangGraph with cyclic reasoning, multi-step planning nodes, and persistent conversation memory.",
            "Added NeMo Guardrails to catch prompt injections, jailbreaks, and out-of-domain queries before retrieval.",
            "Used Qdrant with Jina AI embeddings (1024-dim) for dense search and a Jina Reranker to filter out noisy context.",
            "Served from a FastAPI backend with Portkey gateway (automatic OpenAI/Anthropic failover), Redis rate limiting, and 6-metric RAGAS evaluation.",
        ],
    },
    {
        "slug": "sales-ai-retail",
        "title": "Sales AI — ML + GenAI Retail Intelligence Platform",
        "category": "ML + GENAI",
        "description": "Retail sales forecasting and KPI platform using Prophet, XGBoost, and Azure OpenAI narratives with automated Databricks retraining and Azure deployment.",
        "tags": ["Python", "FastAPI", "React", "TypeScript", "Prophet", "XGBoost", "Azure OpenAI", "Databricks", "Docker", "Azure"],
        "repo_url": "https://github.com/shiwam-m",
        "details": [
            "Built a retail sales forecasting platform with a FastAPI backend and React dashboard for product- and store-level forecasts and KPI monitoring using Prophet and XGBoost.",
            "Integrated Azure OpenAI to explain forecasts, analyze sales performance, and recommend actions from the forecast data.",
            "Set up model retraining on Databricks using Databricks Asset Bundles.",
            "Containerized the services with Docker and pushed images to Azure Container Registry.",
        ],
    },
    {
        "slug": "hybrid-entity-resolution",
        "title": "Hybrid Entity Resolution & NLP Pipeline",
        "category": "NLP PIPELINE",
        "description": "High-throughput entity extraction pipeline for complex Indian naming patterns combining custom linguistic heuristics, fuzzy SQLite caching, and local Llama 3.1 fallback.",
        "tags": ["Python", "Llama 3.1 (Ollama)", "Multiprocessing", "SQLite", "Difflib"],
        "repo_url": "https://github.com/shiwam-m",
        "details": [
            "Built an entity extraction pipeline for complex Indian naming patterns, combining rule-based heuristics, token scoring, and a local LLM fallback.",
            "Resolved 90%+ of edge cases with custom linguistic rules and an SQLite correction cache using fuzzy matching (difflib, 0.90 cutoff), cutting latency and cost.",
            "Used ProcessPoolExecutor to process chunks in parallel across CPU cores on large datasets.",
            "Added an Ollama (Llama 3.1) fallback with batched multiple-choice prompts, JSON validation, and deterministic failovers.",
        ],
    },
]

EXPERIENCE_SEED = [
    {
        "company": "Vspagy",
        "role": "AI/ML Intern",
        "period": "May 2026 — Nov 2026",
        "location": "",
        "bullets": [
            "Designed and built a multi-tenant RAG platform end to end on FastAPI and PGVector for internal banking teams, with retrieval filtered by tenant, company, and location.",
            "Built the full data pipeline: an async crawler (crawl4ai) to fetch banking and news data, plus cleaning and preparation for embedding. Batched ingestion removed timeouts on large PDFs.",
            "Added chunk-level update and delete logic to prevent duplicate vectors, and traced the whole pipeline with LangSmith.",
            "Shipped REST endpoints (/ask, /update-chunk, /crawl) with Pydantic validation for the frontend team.",
        ],
        "tech": ["FastAPI", "PGVector", "crawl4ai", "LangSmith", "Pydantic", "RAG"],
    },
    {
        "company": "Nimbusnext",
        "role": "Software Development Intern",
        "period": "Jul 2025 — Aug 2025",
        "location": "",
        "bullets": [
            "Built a multi-agent LLM system with LangChain and GPT-4, using DAG orchestration to break complex tasks into steps.",
            "Improved prompt relevance by 40% through custom RAG pipelines and system prompt tuning on domain-specific data.",
            "Deployed 5+ REST APIs with FastAPI to connect LLM backends to production frontends.",
            "Tuned vector search in ChromaDB to lower latency and improve grounding and answer accuracy.",
        ],
        "tech": ["LangChain", "GPT-4", "FastAPI", "ChromaDB", "RAG", "Multi-Agent"],
    },
]

RATE_LIMIT_MAX = 3
RATE_LIMIT_WINDOW = timedelta(minutes=10)
_request_log: dict = defaultdict(deque)


def is_rate_limited(ip: str) -> bool:
    now = datetime.now(timezone.utc)
    log = _request_log[ip]
    while log and now - log[0] > RATE_LIMIT_WINDOW:
        log.popleft()
    if len(log) >= RATE_LIMIT_MAX:
        return True
    log.append(now)
    return False


def _save_contact_fallback(record: dict) -> str:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    messages: list = []
    if CONTACT_FALLBACK_FILE.exists():
        try:
            messages = json.loads(CONTACT_FALLBACK_FILE.read_text(encoding="utf-8"))
        except Exception:
            messages = []
    msg_id = str(ObjectId())
    entry = {
        "_id": msg_id,
        **record,
        "created_at": record["created_at"].isoformat(),
    }
    messages.append(entry)
    CONTACT_FALLBACK_FILE.write_text(json.dumps(messages, indent=2), encoding="utf-8")
    return msg_id


async def seed_content():
    if not use_mongo or db is None:
        return
    if await db.projects.count_documents({}) == 0:
        now = datetime.now(timezone.utc)
        await db.projects.insert_many([{**p, "created_at": now} for p in PROJECTS_SEED])
        logger.info("Seeded projects into MongoDB")
    if await db.experience.count_documents({}) == 0:
        now = datetime.now(timezone.utc)
        await db.experience.insert_many([{**e, "created_at": now} for e in EXPERIENCE_SEED])
        logger.info("Seeded experience into MongoDB")


@asynccontextmanager
async def lifespan(_app: FastAPI):
    global mongo_client, db, use_mongo
    if MONGO_URL:
        try:
            from motor.motor_asyncio import AsyncIOMotorClient

            mongo_client = AsyncIOMotorClient(MONGO_URL, serverSelectionTimeoutMS=2500)
            await mongo_client.admin.command("ping")
            db = mongo_client[DB_NAME]
            use_mongo = True
            await db.contact_messages.create_index([("created_at", -1)])
            await seed_content()
            logger.info("Connected to MongoDB database '%s'", DB_NAME)
        except Exception as exc:
            logger.warning("MongoDB unavailable (%s). Falling back to local JSON/seeded mode.", exc)
            use_mongo = False
            db = None
            if mongo_client is not None:
                mongo_client.close()
                mongo_client = None
    else:
        logger.info("MONGO_URL not configured — running in local seeded/JSON fallback mode.")
    yield
    if mongo_client is not None:
        mongo_client.close()


app = FastAPI(title="Shiwam Portfolio API", lifespan=lifespan)
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def health():
    return {
        "status": "ok",
        "service": "shiwam-portfolio",
        "storage": "mongodb" if use_mongo else "local-fallback",
    }


@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    if use_mongo and db is not None:
        docs = await db.projects.find().sort("created_at", 1).to_list(50)
        return [Project.from_mongo(d) for d in docs]
    return [Project(**{"_id": f"seed-proj-{i}", **p}) for i, p in enumerate(PROJECTS_SEED)]


@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    if use_mongo and db is not None:
        docs = await db.experience.find().sort("created_at", 1).to_list(50)
        return [Experience.from_mongo(d) for d in docs]
    return [Experience(**{"_id": f"seed-exp-{i}", **e}) for i, e in enumerate(EXPERIENCE_SEED)]


@api_router.post("/contact")
async def create_contact_message(payload: ContactMessageCreate, request: Request):
    if payload.website.strip():
        return {"ok": True}

    forwarded = request.headers.get("x-forwarded-for")
    ip = forwarded.split(",")[0].strip() if forwarded else (request.client.host if request.client else "unknown")

    if is_rate_limited(ip):
        raise HTTPException(status_code=429, detail="Too many messages sent. Please try again later.")

    msg = ContactMessage(
        name=payload.name,
        email=payload.email,
        message=payload.message,
        created_at=datetime.now(timezone.utc),
    )

    if use_mongo and db is not None:
        result = await db.contact_messages.insert_one(msg.to_mongo())
        logger.info("Contact message saved to MongoDB: %s", result.inserted_id)
        return {"ok": True, "id": str(result.inserted_id), "storage": "mongodb"}

    msg_id = _save_contact_fallback(msg.to_mongo())
    logger.info("Contact message saved to local JSON: %s", msg_id)
    return {"ok": True, "id": msg_id, "storage": "local-fallback"}


@api_router.get("/resume")
async def get_resume():
    if not RESUME_PDF.exists():
        raise HTTPException(status_code=404, detail="Resume not generated yet")
    return FileResponse(RESUME_PDF, media_type="application/pdf", filename="Shiwam_Resume.pdf")


app.include_router(api_router)

default_origins = ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000"]
cors_env = os.environ.get("CORS_ORIGINS", "").strip()
allow_origins = [o.strip() for o in cors_env.split(",") if o.strip()] if cors_env else default_origins

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=allow_origins,
    allow_methods=["*"],
    allow_headers=["*"],
)
