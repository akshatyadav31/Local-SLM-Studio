export interface Model {
    id: string;
    name: string;
    size: string;
    active: boolean;
}

export interface Config {
    temperature: number;
    maxTokens: number;
    topP: number;
}

export interface MetricResult {
    latency: number; // in seconds
    throughput: number; // tokens/sec
    vram: number; // GB
    qualityScore: number; // out of 10
    trace: string;
    optimization: string; // 'SPEED FOCUS', 'REASONING FOCUS', etc.
}

export interface BenchResult {
    modelId: string;
    status: 'idle' | 'running' | 'done' | 'error';
    metrics?: MetricResult;
    error?: string;
}
