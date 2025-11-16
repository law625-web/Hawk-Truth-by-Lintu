
export interface Hallucination {
  text: string;
  explanation: string;
  confidence: number;
}

export interface Source {
  citation: string;
  verified: boolean;
  explanation: string;
}

export interface Bias {
  type: string;
  explanation: string;
  severity: number;
}

export interface AnalysisResult {
  truthScore: number;
  summary: string;
  hallucinations: Hallucination[];
  sources: Source[];
  biases: Bias[];
}
