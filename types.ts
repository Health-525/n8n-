export interface N8nNodeParameters {
  command?: string;
  [key: string]: any;
}

export interface N8nNode {
  parameters: N8nNodeParameters;
  type: string;
  typeVersion: number;
  position: number[];
  id: string;
  name: string;
}

export interface N8nWorkflowData {
  nodes: N8nNode[];
  connections: any;
  pinData?: any;
  meta?: any;
}

export interface OptimizationResult {
  updatedJson: string;
  explanation: string;
}
