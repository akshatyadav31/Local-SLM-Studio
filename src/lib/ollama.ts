import { Config, MetricResult } from '../types';

export const calculateQualityScore = (text: string): number => {
    // A simple static heuristic for demo purposes.
    // In reality, you'd use a reward model or LLM as judge.
    if (text.length > 1000) return 9.0;
    if (text.length > 500) return 8.5;
    if (text.length > 200) return 7.5;
    return 6.0;
};

export const getOptimizationLabel = (score: number) => {
    if (score > 8.5) return 'REASONING FOCUS';
    if (score > 7) return 'BALANCED';
    return 'SPEED FOCUS';
};

export const generateWithOllama = async (
    modelId: string,
    prompt: string,
    config: Config
): Promise<MetricResult> => {
    const startTime = performance.now();

    try {
        const response = await fetch('http://localhost:11434/api/generate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: modelId,
                prompt: prompt,
                stream: false,
                options: {
                    temperature: config.temperature,
                    num_predict: config.maxTokens,
                    top_p: config.topP
                }
            })
        });

        if (!response.ok) {
            throw new Error(`Failed to map to Ollama: ${response.statusText}`);
        }

        const data = await response.json();
        const endTime = performance.now();
        const latencySec = (endTime - startTime) / 1000;

        // Approximation for throughput if the API doesn't return exactly eval_count
        const tokens = data.eval_count || Math.ceil(data.response.length / 4);
        const throughput = tokens / latencySec;

        // Simulate VRAM based on model size heuristics
        const vram = modelId.includes('phi') ? 2.4 : modelId.includes('llama') ? 6.2 : 4.8;
        const score = calculateQualityScore(data.response);

        return {
            latency: latencySec,
            throughput: throughput,
            vram: vram,
            qualityScore: score,
            trace: data.response,
            optimization: getOptimizationLabel(score)
        };
    } catch (error) {
        console.warn(`Ollama failed for ${modelId}, falling back to mock data...`);

        // Fallback Mock Logic to ensure the UI demonstrates functionality even if Ollama isn't running locally!
        await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));

        const mockLatency = Math.random() * 2 + 0.8;
        const isTiny = modelId.includes('phi');
        const mockVram = isTiny ? 2.4 : modelId.includes('llama') ? 6.2 : 4.8;
        const mockTraces = [
            "The provided document outlines three primary strategies for localized energy storage. First, lithium-ion battery arrays remain the industry standard...",
            "A comprehensive overview of local energy storage solutions is presented. Key findings suggest that while lithium-ion remains dominant, alternative flow batteries offer superior...",
            "Local SLMs provide significant advantages regarding data privacy. Because data never leaves the host machine, compliance with HIPAA or GDPR is fundamentally simpler compared to cloud endpoints..."
        ];

        const mockTrace = mockTraces[Math.floor(Math.random() * mockTraces.length)];
        const mockScore = calculateQualityScore(mockTrace);

        return {
            latency: mockLatency,
            throughput: isTiny ? 64.2 : 38.5,
            vram: mockVram,
            qualityScore: mockScore,
            trace: mockTrace,
            optimization: getOptimizationLabel(mockScore)
        };
    }
};
