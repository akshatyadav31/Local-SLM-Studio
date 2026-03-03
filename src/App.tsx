import { useState } from 'react';
import './App.css';
import { Sidebar } from './components/Sidebar';
import { BenchmarkPrompt } from './components/BenchmarkPrompt';
import { ResultsPane } from './components/ResultsPane';
import { Model, Config, BenchResult } from './types';
import { generateWithOllama } from './lib/ollama';

const INITIAL_MODELS: Model[] = [
  { id: 'phi3:mini', name: 'Phi-3 Mini', size: '3.8B', active: true },
  { id: 'mistral', name: 'Mistral 7B v0.3', size: '7B', active: true },
  { id: 'llama3', name: 'Llama 3 8B', size: '8B', active: false },
];

const INITIAL_CONFIG: Config = {
  temperature: 0.7,
  maxTokens: 2048,
  topP: 0.9,
};

function App() {
  const [models, setModels] = useState<Model[]>(INITIAL_MODELS);
  const [config, setConfig] = useState<Config>(INITIAL_CONFIG);
  const [prompt, setPrompt] = useState<string>('');
  const [results, setResults] = useState<Record<string, BenchResult>>({});
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const handleModelToggle = (id: string) => {
    setModels(prev => prev.map(m => m.id === id ? { ...m, active: !m.active } : m));
  };

  const handleConfigChange = (key: keyof Config, value: number) => {
    setConfig(prev => ({ ...prev, [key]: value }));
  };

  const handleRunBenchmark = async () => {
    if (!prompt.trim()) return;

    setIsRunning(true);

    const activeModels = models.filter(m => m.active);

    // Initialize results state
    const newResults: Record<string, BenchResult> = {};
    activeModels.forEach(m => {
      newResults[m.id] = { modelId: m.id, status: 'running' };
    });
    setResults(newResults);

    // Run inference for all models in parallel
    const promises = activeModels.map(async (model) => {
      try {
        const metrics = await generateWithOllama(model.id, prompt, config);
        setResults(prev => ({
          ...prev,
          [model.id]: {
            modelId: model.id,
            status: 'done',
            metrics
          }
        }));
      } catch (err: any) {
        setResults(prev => ({
          ...prev,
          [model.id]: {
            modelId: model.id,
            status: 'error',
            error: err.message
          }
        }));
      }
    });

    await Promise.allSettled(promises);
    setIsRunning(false);
  };

  return (
    <div className="app-layout">
      <Sidebar
        models={models}
        config={config}
        onModelToggle={handleModelToggle}
        onConfigChange={handleConfigChange}
      />

      <BenchmarkPrompt
        prompt={prompt}
        setPrompt={setPrompt}
        onRun={handleRunBenchmark}
        isRunning={isRunning}
      />

      <ResultsPane
        results={results}
        models={models}
      />
    </div>
  );
}

export default App;
