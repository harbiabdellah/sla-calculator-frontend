export interface ComplaintRequest {
  priority: number;
  captureDateTime: string;
}

export interface SlaResponse {
  deadline: string;
}

export interface PriorityOption {
  value: number;
  label: string;
  hours: number;
  color: string;
  icon: string;
}