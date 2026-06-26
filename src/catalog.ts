import type { Control } from './types.js';

export const PROJECT_NAME = 'aws-bedrock-observability-lens';
export const AWS_SERVICE_FOCUS = 'Amazon CloudWatch and Amazon Bedrock';
export const DOMAIN = 'ai-observability';

export const DEFAULT_CONTROLS: Control[] = [
  { name: 'slo-window', weight: 30, requiredTags: ["slo","latency"] },
  { name: 'token-budget', weight: 25, requiredTags: ["tokens","budget"] },
  { name: 'error-budget', weight: 25, requiredTags: ["errors","availability"] },
  { name: 'trace-correlation', weight: 20, requiredTags: ["trace"] }
];

export const RECOMMENDATIONS = [
  'Make the deterministic gate run in CI before deployment.',
  'Keep AWS and Bedrock calls behind adapters so tests remain fast and credential-free.',
  'Emit structured audit events for every blocked or manually reviewed workload.',
  'Review control weights during architecture reviews instead of burying them in prompts.'
];
