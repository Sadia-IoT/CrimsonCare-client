export interface HealthResponse {
  status: "ok";
  service: "crimsoncare-server";
  database: "connected" | "disconnected";
  timestamp: string;
}
