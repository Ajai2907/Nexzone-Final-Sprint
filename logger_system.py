
import logging
from datetime import datetime

# Configure log file
logging.basicConfig(
    filename="monitoring.log",
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)


def log_event(message):
    logging.info(message)
    print("[INFO]", message)


def log_warning(message):
    logging.warning(message)
    print("[WARNING]", message)


def log_error(message):
    logging.error(message)
    print("[ERROR]", message)


def log_incident(incident_id, severity, message):
    logging.critical(
        f"INCIDENT ID: {incident_id} | "
        f"SEVERITY: {severity} | MESSAGE: {message}"
    )
    print("[INCIDENT LOGGED]", incident_id)


if __name__ == "__main__":
    print("--- LOG COLLECTION SYSTEM ---")

    log_event("Infrastructure monitoring started")
    log_warning("CPU usage is above normal")
    log_error("Application connection failed")

    log_incident(
        "INC-0001",
        "HIGH",
        "CPU usage exceeded threshold"
    )

    print("Log collection completed.")
    print("Log file created: monitoring.log")
