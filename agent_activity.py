
from datetime import datetime


agent_activities = []


def record_activity(agent_name, action, status, details):
    activity = {
        "agent_name": agent_name,
        "action": action,
        "status": status,
        "details": details,
        "timestamp": datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }

    agent_activities.append(activity)

    print("\n--- AGENT ACTIVITY RECORDED ---")
    print("Agent:", agent_name)
    print("Action:", action)
    print("Status:", status)
    print("Details:", details)
    print("Timestamp:", activity["timestamp"])


def display_activities():
    print("\n===== AGENT ACTIVITY HISTORY =====")

    if not agent_activities:
        print("No activities recorded.")
        return

    for activity in agent_activities:
        print(activity)


if __name__ == "__main__":
    record_activity(
        "Monitoring Agent",
        "CPU Monitoring",
        "SUCCESS",
        "CPU metrics collected successfully"
    )

    record_activity(
        "Health Check Agent",
        "Application Health Check",
        "FAILED",
        "Application endpoint is unavailable"
    )

    display_activities()
