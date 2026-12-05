
from metrics import (
    get_system_metrics,
    get_top_processes,
    detect_anomalies
)

from incident_manager import generate_incident, display_incidents
from logger_system import log_event, log_warning
from agent_activity import record_activity, display_activities


def run_integration_test():

    print("\n===== SENTINEL INTEGRATION TEST =====")

    # 1. Collect system metrics
    print("\n[1] Collecting system metrics...")

    metrics = get_system_metrics()

    print("CPU Usage:", metrics["cpu_percent"], "%")
    print("RAM Usage:", metrics["memory_percent"], "%")
    print("Disk Usage:", metrics["disk_percent"], "%")

    # 2. Collect top processes
    print("\n[2] Collecting top processes...")

    processes = get_top_processes()

    for process in processes:
        print(process)

    # 3. Detect anomalies
    print("\n[3] Detecting anomalies...")

    anomalies = detect_anomalies(metrics)

    if anomalies:
        for anomaly in anomalies:
            print(anomaly)

            generate_incident(anomaly)

            log_warning(anomaly["message"])

    else:
        print("No anomalies detected.")
        log_event("System operating normally")

    # 4. Record agent activity
    print("\n[4] Recording agent activity...")

    record_activity(
        "Sentinel Monitoring Agent",
        "System Metrics Collection",
        "SUCCESS",
        "Metrics and process data collected"
    )

    # 5. Display incidents
    print("\n[5] Active incidents:")

    display_incidents()

    # 6. Display activity history
    print("\n[6] Agent activity history:")

    display_activities()

    print("\n===== INTEGRATION TEST COMPLETED =====")


if __name__ == "__main__":
    run_integration_test()
