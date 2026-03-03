import React from 'react';
import { Activity, Box, Check } from 'lucide-react';
import { Model, Config } from '../types';

interface SidebarProps {
    models: Model[];
    config: Config;
    onModelToggle: (id: string) => void;
    onConfigChange: (key: keyof Config, value: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ models, config, onModelToggle, onConfigChange }) => {
    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <div className="app-brand">
                    <div className="app-icon">
                        <Activity size={24} />
                    </div>
                    <div>
                        <div className="app-title">SLM Studio</div>
                        <div className="app-subtitle">Offline LLM Performance Lab</div>
                    </div>
                </div>
                <div className="status-badge">
                    <div className="status-indicator"></div>
                    LOCAL • OFFLINE
                </div>
            </div>

            <div className="sidebar-section">
                <h3 className="heading-sm sidebar-section-title">Target Models</h3>
                <div className="models-list">
                    {models.map(model => (
                        <div
                            key={model.id}
                            className={`model-item ${model.active ? 'active' : ''}`}
                            onClick={() => onModelToggle(model.id)}
                        >
                            <Box size={16} className="model-icon" />
                            <div style={{ flexGrow: 1 }}>{model.name} <span style={{ color: 'var(--text-muted)' }}>({model.size})</span></div>
                            {model.active && <Check size={16} />}
                        </div>
                    ))}
                </div>
            </div>

            <div className="sidebar-section">
                <h3 className="heading-sm sidebar-section-title">Inference Config</h3>

                <div className="config-item">
                    <div className="config-header">
                        <span>Temperature</span>
                        <span className="config-value">{config.temperature.toFixed(1)}</span>
                    </div>
                    <input
                        type="range" min="0" max="2" step="0.1"
                        value={config.temperature}
                        onChange={(e) => onConfigChange('temperature', parseFloat(e.target.value))}
                    />
                </div>

                <div className="config-item">
                    <div className="config-header">
                        <span>Max Tokens</span>
                        <span className="config-value">{config.maxTokens}</span>
                    </div>
                    <input
                        type="range" min="256" max="8192" step="256"
                        value={config.maxTokens}
                        onChange={(e) => onConfigChange('maxTokens', parseInt(e.target.value))}
                    />
                </div>

                <div className="config-item">
                    <div className="config-header">
                        <span>Top-p</span>
                        <span className="config-value">{config.topP.toFixed(1)}</span>
                    </div>
                    <input
                        type="range" min="0.1" max="1" step="0.1"
                        value={config.topP}
                        onChange={(e) => onConfigChange('topP', parseFloat(e.target.value))}
                    />
                </div>
            </div>

            <div className="system-health">
                <div className="health-header">
                    <h3 className="heading-sm">System Health</h3>
                    <span className="gpu-tag">RTX 4090 Active</span>
                </div>

                <div className="health-metric">
                    <div className="health-metric-label">
                        <span>CPU LOAD</span>
                        <span>24%</span>
                    </div>
                    <div className="health-bar-bg">
                        <div className="health-bar-fill" style={{ width: '24%' }}></div>
                    </div>
                </div>

                <div className="health-metric">
                    <div className="health-metric-label">
                        <span>VRAM USE</span>
                        <span>8.2 / 24 GB</span>
                    </div>
                    <div className="health-bar-bg">
                        <div className="health-bar-fill" style={{ width: '34%' }}></div>
                    </div>
                </div>
            </div>
        </aside>
    );
};
