import React from 'react';
import { Download, Share2, BarChart } from 'lucide-react';
import { BenchResult, Model } from '../types';

interface ResultsPaneProps {
    results: Record<string, BenchResult>;
    models: Model[];
}

export const ResultsPane: React.FC<ResultsPaneProps> = ({ results, models }) => {
    const activeModels = models.filter(m => m.active);

    return (
        <div className="results-panel">
            <div className="results-header">
                <h2>Performance Results</h2>
                <div className="results-actions">
                    <button className="icon-btn" title="Export Results"><Download size={18} /></button>
                    <button className="icon-btn" title="Share Comparison"><Share2 size={18} /></button>
                </div>
            </div>

            {activeModels.map(model => {
                const res = results[model.id];
                const status = res?.status || 'idle';
                const metrics = res?.metrics;

                return (
                    <div key={model.id} className="result-card">
                        <div className="result-card-header">
                            <div className="result-model-name">
                                <div className={`status-dot ${status}`}></div>
                                {model.name} <span style={{ color: 'var(--text-muted)' }}>({model.id.includes('phi') ? 'Q4_K_M' : 'Q4_0'})</span>
                            </div>
                            <div className="device-tag">DEVICE: GPU-0</div>
                        </div>

                        <div className="metrics-grid">
                            <div className="metric-box">
                                <span className="metric-label">Latency</span>
                                <div className="metric-value highlight">{metrics ? metrics.latency.toFixed(2) : '--'}<span>s</span></div>
                            </div>
                            <div className="metric-box">
                                <span className="metric-label">Throughput</span>
                                <div className="metric-value">{metrics ? metrics.throughput.toFixed(1) : '--'}<span> t/s</span></div>
                            </div>
                            <div className="metric-box">
                                <span className="metric-label">VRAM</span>
                                <div className="metric-value">{metrics ? metrics.vram.toFixed(1) : '--'}<span>GB</span></div>
                            </div>
                        </div>

                        <div className="trace-box">
                            <div className="trace-header">
                                <span className="heading-sm">Output Quality Trace</span>
                                <span className="heading-sm">Score: {metrics ? `${metrics.qualityScore}/10` : '--/10'}</span>
                            </div>
                            <div className="trace-content">
                                {metrics ? (
                                    <>
                                        <span style={{ fontStyle: 'italic' }}>{metrics.trace}</span>
                                        {status === 'running' && <span className="cursor"></span>}
                                    </>
                                ) : (
                                    <span style={{ color: 'var(--border-light)' }}>Awaiting execution...</span>
                                )}
                            </div>
                        </div>

                        {metrics && (
                            <div className="tradeoff-bar-container">
                                <div className="tradeoff-header">
                                    <span>Optimization Tradeoff</span>
                                    <span>{metrics.optimization}</span>
                                </div>
                                <div className="tradeoff-track">
                                    <div className="tradeoff-segment active"></div>
                                    <div className={`tradeoff-segment ${metrics.qualityScore > 7 ? 'active' : ''}`}></div>
                                    <div className={`tradeoff-segment ${metrics.qualityScore > 8.5 ? 'active' : ''}`}></div>
                                    <div className="tradeoff-segment"></div>
                                    <div className="tradeoff-segment"></div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}

            <div className="observation">
                <div className="obs-text">
                    <h4>Lab Observation</h4>
                    <p>Phi-3 Mini shows 40% higher efficiency in T/s while maintaining ~85% of Mistral's expected accuracy for this task.</p>
                </div>
                <div className="obs-tag">
                    <BarChart size={16} className="text-secondary" />
                    <span>REPORT: <br />GEN-042</span>
                </div>
            </div>
        </div>
    );
};
