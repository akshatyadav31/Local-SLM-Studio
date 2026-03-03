# 🚀 Local SLM Studio

An Offline Last-Mile AI Performance Benchmarking Lab.

This application is a system-level engineering tool built to simultaneously benchmark, evaluate, and profile Local Small Language Models (SLMs) such as Microsoft's Phi-3 Mini, Mistral-7B, and Meta's LLaMA 3. 


## 📸 Application Preview

<p align="center">
  <img src="./slm-studio-dashboard.png" width="48%" />
  <img src="./slm-studio-benchmark.png" width="48%" />
</p>

### Why Local SLMs?
This project demonstrates solving real-world constraints across three axes:
1. **Privacy:** Data never leaves the host device. Ideal for healthcare, finance, or air-gapped internal enterprise systems.
2. **Latency:** Eliminates network I/O, DNS resolution, and API queuing, resulting in instant time-to-first token responses.
3. **Cost Control:** $0 per API call. By maximizing existing Edge and endpoint CapEx hardware, OpEx token bills are entirely mitigated for heavy workloads.

*(Read the full system analysis in `benchmark_analysis.md`)*

## ✨ Features
- **Concurrent Inference**: Evaluates up to 3 LLMs in parallel locally.
- **Dynamic Metric Profiling**: Real-time throughput (Tokens/second), inferred latency (First Token Time), and VRAM heuristic usage tracking.
- **Premium Dashboards**: Built with a reactive, fluid, and robust React frontend simulating hardware control boards.
- **Configurable Context**: Manipulate inference bounds like `Temperature`, `Top-p`, and maximum determinism constraints on the fly.

## 🛠 Tech Stack
- **Frontend Core:** React, TypeScript, Vite
- **UI & Layout:** CSS Grid/Flexbox, `lucide-react` (icons)
- **Engine Back-end:** `Ollama` API (localhost daemon)

## 📦 Getting Started

### 1. Prerequisites (Ollama & Models)
You must have [Ollama](https://ollama.com/) installed on your machine.
Download the target benchmark models via your terminal:
```bash
ollama run phi3:mini
ollama run mistral
ollama run llama3
```

*(Note: The UI contains a graceful mock fallback mode if Ollama is fully offline, allowing the interface to be demonstrated without downloading large weights).*

### 2. Run the Studio Dashboard
Clone this repository and run the React frontend:

```bash
npm install
npm run dev
```

Visit `http://localhost:5173` in your browser.

## 🧠 Evaluation Examples
Good benchmarks use a consistent, deterministic control group. Test prompts such as:
- **Factual Summarization:** "Summarize the history of the lithium-ion battery in 3 bullet points."
- **Reasoning Nuance:** "Explain Retrieval Augmented Generation in simple terms."

Observe the **Quality vs. Speed Trade-offs**: Smaller models (Phi-3) prioritize throughput resulting in high responsiveness, while heavy models (LLaMA 3) prioritize context depth but suffer in raw latency processing on Edge hardware.

## 📜 License
MIT
