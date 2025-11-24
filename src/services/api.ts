const API_BASE_URL = 'https://gridflex-backend-152882144214.europe-west2.run.app';

export interface DemoResponse {
  success: boolean;
  data: {
    workload_data: any;
    grid_data: any;
    orchestrator_data: any;
    decisions: any[];
    impact_metrics: any;
  };
  message?: string;
}

export interface ConnectionStatus {
  connected: boolean;
  latency?: number;
  error?: string;
}

export const testConnection = async (): Promise<ConnectionStatus> => {
  const startTime = Date.now();
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(10000),
    });
    
    const latency = Date.now() - startTime;
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    return {
      connected: true,
      latency,
    };
  } catch (error) {
    return {
      connected: false,
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
};

export const generateDemo = async (): Promise<DemoResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/demo/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      signal: AbortSignal.timeout(30000),
    });
    
    if (!response.ok) {
      throw new Error(`Backend returned ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};
