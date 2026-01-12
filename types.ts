
export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface WorkflowStep {
  id: string;
  title: string;
  tool: 'WordPress' | 'Zapier' | 'HubSpot';
  description: string;
  icon: string;
}

export enum IntegrationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
