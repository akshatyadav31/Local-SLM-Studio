import React from 'react';
import { AlignLeft, Zap, BarChart2, Rocket } from 'lucide-react';

interface BenchmarkPromptProps {
    prompt: string;
    setPrompt: (v: string) => void;
    onRun: () => void;
    isRunning: boolean;
}

export const BenchmarkPrompt: React.FC<BenchmarkPromptProps> = ({ prompt, setPrompt, onRun, isRunning }) => {
    return (
        <main className="main-content">
            <div className="page-header">
                <h1>Benchmark Prompt</h1>
                <p>Define the task and constraints for parallel evaluation.</p>
            </div>

            <div className="prompt-area">
                <div className="prompt-header">
                    <span className="heading-sm">System Context / Prompt</span>
                    <button className="prompt-preset">
                        <AlignLeft size={14} /> Preset: Summarization
                    </button>
                </div>

                <div className="textarea-container">
                    <textarea
                        className="prompt-input"
                        placeholder="Enter benchmark prompt here..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                    <div className="prompt-footer">
                        <span className="token-count">UTF-8 | {prompt.length > 0 ? Math.ceil(prompt.length / 4) : 0} Tokens</span>
                    </div>
                </div>
            </div>

            <div className="info-cards-row">
                <div className="info-card glass-panel">
                    <div className="info-card-header">
                        <Zap size={18} className="text-secondary" />
                        <span>Concurrency</span>
                    </div>
                    <div className="info-card-desc">
                        Run up to 3 models simultaneously
                    </div>
                </div>
                <div className="info-card glass-panel">
                    <div className="info-card-header">
                        <BarChart2 size={18} className="text-secondary" />
                        <span>Metrics</span>
                    </div>
                    <div className="info-card-desc">
                        Tracking T/s, VRAM, and Latency
                    </div>
                </div>
            </div>

            <div className="run-btn-container">
                <button
                    className="btn-primary run-btn"
                    onClick={onRun}
                    disabled={isRunning}
                    style={{ opacity: isRunning ? 0.7 : 1, cursor: isRunning ? 'not-allowed' : 'pointer' }}
                >
                    <Rocket size={20} />
                    {isRunning ? 'BENCHMARKING...' : 'RUN SIMULTANEOUS BENCHMARK'}
                </button>
            </div>
        </main>
    );
};
