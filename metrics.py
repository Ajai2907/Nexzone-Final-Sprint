
import psutil
import time


# ==========================================
# 1. SYSTEM METRICS MONITORING
# ==========================================

def get_system_metrics():

    cpu_percent = psutil.cpu_percent(interval=1)

    memory = psutil.virtual_memory()

    disk = psutil.disk_usage("C:\\")

    network = psutil.net_io_counters()

    return {
        "timestamp": time.time(),

        "cpu_percent": cpu_percent,

        "memory_total": memory.total,
        "memory_used": memory.used,
        "memory_available": memory.available,
        "memory_percent": memory.percent,

        "disk_total": disk.total,
        "disk_used": disk.used,
        "disk_free": disk.free,
        "disk_percent": disk.percent,

        "network_bytes_sent": network.bytes_sent,
        "network_bytes_received": network.bytes_recv
    }


# ==========================================
# 2. PROCESS MONITORING
# ==========================================

def get_top_processes():

    processes = []

    for process in psutil.process_iter(
        ["pid", "name", "memory_percent", "cpu_percent"]
    ):

        try:
            process_info = process.info

            processes.append({
                "pid": process_info["pid"],
                "name": process_info["name"],
                "memory_percent": process_info["memory_percent"],
                "cpu_percent": process_info["cpu_percent"]
            })

        except (psutil.NoSuchProcess, psutil.AccessDenied):
            continue

    processes.sort(
        key=lambda process: process["memory_percent"] or 0,
        reverse=True
    )

    return processes[:5]


# ==========================================
# 3. ANOMALY DETECTION
# ==========================================

def detect_anomalies(metrics):

    anomalies = []

    if metrics["cpu_percent"] > 80:
        anomalies.append({
            "type": "HIGH_CPU_USAGE",
            "severity": "HIGH",
            "value": metrics["cpu_percent"],
            "message": "CPU usage exceeded 80%"
        })

    if metrics["memory_percent"] > 85:
        anomalies.append({
            "type": "HIGH_MEMORY_USAGE",
            "severity": "HIGH",
            "value": metrics["memory_percent"],
            "message": "Memory usage exceeded 85%"
        })

    if metrics["disk_percent"] > 90:
        anomalies.append({
            "type": "HIGH_DISK_USAGE",
            "severity": "CRITICAL",
            "value": metrics["disk_percent"],
            "message": "Disk usage exceeded 90%"
        })

    return anomalies


# ==========================================
# 4. CONTINUOUS MONITORING
# ==========================================

if __name__ == "__main__":

    print("====================================")
    print(" SENTINEL SYSTEM MONITORING STARTED ")
    print("====================================")
    print("Press Ctrl + C to stop monitoring\n")

    try:

        while True:

            metrics = get_system_metrics()

            top_processes = get_top_processes()

            anomalies = detect_anomalies(metrics)

            print("\nSYSTEM METRICS:")
            print(metrics)

            print("\nTOP 5 RAM-CONSUMING PROCESSES:")

            for process in top_processes:
                print(process)

            print("\nANOMALIES DETECTED:")

            if anomalies:
                for anomaly in anomalies:
                    print(anomaly)
            else:
                print("No anomalies detected.")

            print("\n" + "-" * 60)

            time.sleep(3)

    except KeyboardInterrupt:
        print("\nSentinel Monitoring Stopped.")
