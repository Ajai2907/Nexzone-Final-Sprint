
import requests
from datetime import datetime

# Configure this URL when Member 3's backend is ready
BACKEND_URL = "http://127.0.0.1:8000/api/monitoring"


def send_monitoring_data(data):
    print("\n--- BACKEND INTEGRATION ---")

    payload = {
        "source": "Infrastructure Monitoring Agent",
        "timestamp": datetime.now().isoformat(),
        "data": data
    }

    try:
        response = requests.post(
            BACKEND_URL,
            json=payload,
            timeout=5
        )

        if response.status_code in (200, 201, 202):
            print("Data sent successfully!")
            print("Status Code:", response.status_code)
            return True

        print("Backend rejected data.")
        print("Status Code:", response.status_code)
        return False

    except requests.exceptions.ConnectionError:
        print("Backend is not available yet.")
        return False

    except requests.exceptions.Timeout:
        print("Backend request timed out.")
        return False

    except Exception as error:
        print("Integration Error:", error)
        return False


if __name__ == "__main__":
    sample_data = {
        "cpu_usage": 75.5,
        "memory_usage": 82.3,
        "disk_usage": 49.8,
        "status": "HEALTHY"
    }

    send_monitoring_data(sample_data)
