---
title: "Doc-RAG: Offline GraphRAG Knowledge Base"
slug: "doc-rag"
category: ["AI", "Research"]
summary: "A fully local system that reads scientific documents, builds a knowledge graph and answers questions with source citations, with no cloud APIs."
role: "Designed and built the whole system, including the evaluation."
status: "Personal project"
stack: ["Python", "LightRAG", "Ollama (qwen2.5:3b)", "FastEmbed (ONNX)", "NetworkX", "NanoVectorDB"]
links:
  github: "TODO: add the repository link when it is public with a README"
featured: true
screenshots: ["assets/projects/doc-rag/01.png"]
---

## The problem
Plain vector search splits documents into chunks and misses connections that span several papers. Uploading lab documents to cloud AI services also raises confidentiality and cost issues.

## What I built
- A fully local pipeline: Ollama (qwen2.5:3b) for the language model and a CPU embedding service (FastEmbed, bge-small via ONNX), with NetworkX and NanoVectorDB for graph and vector storage.
- Ingestion of more than 110 scientific PDFs, DOCX and Markdown files: parsing, chunking, embeddings and storage.
- An 18-class domain ontology with few-shot prompts for structured extraction: 1,438 chunks processed into 15,199 entities and 7,252 relationships.
- Reliability for a small model: JSON validation and retry, SHA-256 deduplication and incremental saving.
- A command-line tool with five retrieval modes and source citations.

## How I measured it
I wrote an evaluation script and tested hybrid retrieval on a 10-question test set against expected source documents: 70% Recall@1, 90% Recall@3, 100% Recall@5. One query ranked its source fourth, which shows where ranking can improve.

## Honest notes
The test set is small, so treat the results as a first benchmark. TODO: confirm the numbers against your saved results before publishing and add the GitHub link once the repository is public.
