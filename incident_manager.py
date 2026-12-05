
from datetime import datetime


active_incidents = {}


def generate_incident(anomaly):
    anomaly_type = anomaly.get("type", "UNKNOWN_ANOMALY")
    severity = anomaly.get("severity", "MEDIUM")
    message = anomaly.get("message", "Anomaly detected")

    # Prevent duplicate incidents
    if anomaly_type in active_incidents:
        print(f"[DUPLICATE] Incident already exists: {anomaly_type}")
        return

    incident_id = f"INC-{len(active_incidents) + 1:04d}"

    incident = {
        "incident_id": incident_id,
        "type": anomaly_type,
        "severity": severity,
        "message": message,
        "status": "OPEN",
        "created_at": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }

    active_incidents[anomaly_type] = incident

    print("\n--- NEW INCIDENT CREATED ---")
    print("Incident ID:", incident["incident_id"])
    print("Type:", incident["type"])
    print("Severity:", incident["severity"])
    print("Message:", incident["message"])
    print("Status:", incident["status"])
    print("Created At:", incident["created_at"])


def display_incidents():
    print("\n--- ACTIVE INCIDENTS ---")

    if not active_incidents:
        print("No active incidents.")
        return

    for incident in active_incidents.values():
        print(incident)


if __name__ == "__main__":
    sample_anomaly = {
        "type": "HIGH_CPU_USAGE",
        "severity": "HIGH",
        "message": "CPU usage exceeded 80%"
    }

    generate_incident(sample_anomaly)

    # Same anomaly again — duplicate will be prevented
    generate_incident(sample_anomaly)

    display_incidents()
