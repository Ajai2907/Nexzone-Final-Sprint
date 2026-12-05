
print("CHAOS LAB STARTED", flush=True)

def run_chaos_lab():
    print("===== SAFE CHAOS LAB =====", flush=True)
    print("1. Simulate CPU anomaly", flush=True)
    print("2. Simulate Memory anomaly", flush=True)
    print("3. Simulate Application failure", flush=True)
    print("4. Exit", flush=True)

    choice = input("Enter your choice: ")

    if choice == "1":
        print("HIGH_CPU_USAGE | HIGH")
    elif choice == "2":
        print("HIGH_MEMORY_USAGE | HIGH")
    elif choice == "3":
        print("APPLICATION_DOWN | CRITICAL")
    elif choice == "4":
        print("Chaos Lab closed.")
    else:
        print("Invalid choice.")


if __name__ == "__main__":
    run_chaos_lab()
