export type UserRole = 'citizen' | 'operator' | 'rescue' | 'admin';

export interface User {
  id: number;
  username: string;
  email: string;
  full_name: string;
  role: UserRole;
  phone_number?: string;
}

export type Priority = 'P0' | 'P1' | 'P2' | 'P3';
export type IncidentStatus = 'reported' | 'verifying' | 'verified' | 'dispatched' | 'resolved' | 'closed';

export interface Location {
  id?: number;
  latitude: number;
  longitude: number;
  address?: string;
  landmark?: string;
  city?: string;
  district?: string;
  state?: string;
  postal_code?: string;
}

export interface Incident {
  id: number;
  incident_number: string;
  title: string;
  description: string;
  category: string;
  priority: Priority;
  status: IncidentStatus;
  location: Location;
  severity_score?: number;
  verified_by_user_id?: number;
  verified_at?: string;
  priority_override_reason?: string;
  created_at: string;
  updated_at: string;
  reports_count?: number;
  evidence_count?: number;
  assignments?: Assignment[];
}

export interface Report {
  id: number;
  report_number: string;
  incident_id?: number;
  citizen_user_id?: number;
  raw_text: string;
  source_type: 'web' | 'mobile' | 'voice' | 'offline_sync';
  language: 'en' | 'kn' | 'hi';
  location: Location;
  original_timestamp: string;
  sync_status: 'synced' | 'pending';
  created_at: string;
}

export interface RescueTeam {
  id: number;
  team_code: string;
  name: string;
  leader_name: string;
  contact_phone: string;
  current_location: Location;
  capabilities: string[];
  availability: 'available' | 'assigned' | 'on_scene' | 'off_duty';
  capacity: number;
  current_assignment_id?: number;
}

export interface Assignment {
  id: number;
  incident_id: number;
  rescue_team_id: number;
  status: 'recommended' | 'dispatched' | 'on_scene' | 'completed' | 'cancelled';
  recommendation_score?: number;
  travel_distance_km?: number;
  estimated_travel_minutes?: number;
  dispatch_notes?: string;
  rescue_team?: RescueTeam;
  dispatched_at?: string;
  arrived_at?: string;
  completed_at?: string;
}

export interface AIAnalysisResult {
  id: number;
  analysis_type: 'vision' | 'speech' | 'nlp' | 'severity' | 'duplicate';
  model_name: string;
  model_version: string;
  inference_time_ms: number;
  structured_output: Record<string, any>;
  confidence_score: number;
  status: 'completed' | 'failed' | 'fallback';
  created_at: string;
}
