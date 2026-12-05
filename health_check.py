
import requests
import time
from datetime import datetime


def check_application(url):
    print("\n--- APPLICATION HEALTH CHECK ---")

    try:
        start_time = time.time()
        response = requests.get(url, timeout=5)
        response_time = round((time.time() - start_time) * 1000, 2)

        status = "HEALTHY" if response.status_code == 200 else "UNHEALTHY"

        print("URL:", url)
        print("Status:", status)
        print("HTTP Code:", response.status_code)
        print("Response Time:", response_time, "ms")
        print("Checked At:", datetime.now())

    except requests.exceptions.Timeout:
        print("Application Status: TIMEOUT")

    except requests.exceptions.ConnectionError:
        print("Application Status: DOWN")

    except Exception as e:
        print("Error:", e)


print("Health Check Script Started")

if __name__ == "__main__":
    check_application("http://127.0.0.1:8000/health")
