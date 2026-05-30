# main.py – VectorShift Pipeline Parser API
# Part 4 backend: receives a pipeline graph and returns structural analysis.
#
# Run with:
#   pip install fastapi uvicorn networkx
#   uvicorn main:app --reload --port 8000

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Any
import networkx as nx

app = FastAPI(title="VectorShift Pipeline API")

# ── CORS ────────────────────────────────────────────────────────────────────
# Allow requests from the React dev server (port 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Health check ─────────────────────────────────────────────────────────────
@app.get("/")
def read_root():
    return {"status": "ok", "service": "VectorShift Pipeline API"}


# ── Request schema ────────────────────────────────────────────────────────────
class PipelineRequest(BaseModel):
    # Each node is a React Flow node object; we only need the 'id' field.
    nodes: list[Any]
    # Each edge is a React Flow edge object; we need 'source' and 'target'.
    edges: list[Any]


# ── Pipeline parse endpoint ───────────────────────────────────────────────────
@app.post("/pipelines/parse")
def parse_pipeline(pipeline: PipelineRequest):
    """
    Analyse a pipeline graph and return:
      num_nodes – total node count
      num_edges – total edge count
      is_dag    – True if the directed graph has no cycles
    """
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # Build a directed graph using networkx
    G = nx.DiGraph()

    for node in pipeline.nodes:
        G.add_node(node["id"])

    for edge in pipeline.edges:
        # React Flow edges always have 'source' and 'target' keys
        G.add_edge(edge["source"], edge["target"])

    # nx.is_directed_acyclic_graph returns False for disconnected or cyclic graphs
    is_dag = nx.is_directed_acyclic_graph(G)

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag":    is_dag,
    }
