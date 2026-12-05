
import {
  Server,
  Cpu,
  MemoryStick,
  HardDrive,
  Activity,
  Wifi,
  AlertTriangle,
} from "lucide-react";

const infrastructure = [
  {
    name: "Production Server 01",
    id: "SRV-PROD-001",
    status: "Operational",
    cpu: 42,
    memory: 68,
    storage: 54,
    location: "Chennai, India",
  },
  {
    name: "Production Server 02",
    id: "SRV-PROD-002",
    status: "Operational",
    cpu: 31,
    memory: 57,
    storage: 48,
    location: "Mumbai, India",
  },
  {
    name: "Database Cluster",
    id: "DB-CLUSTER-001",
    status: "Warning",
    cpu: 78,
    memory: 84,
    storage: 72,
    location: "Bangalore, India",
  },
  {
    name: "Backup Server",
    id: "SRV-BACKUP-001",
    status: "Operational",
    cpu: 19,
    memory: 36,
    storage: 61,
    location: "Hyderabad, India",
  },
];

function MetricBar({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  const color =
    value >= 80
      ? "#D97842"
      : value >= 60
      ? "#C5A45D"
      : "#3F604A";

  return (
    <div className="mt-4">
      <div className="flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-[#77796F]">
          {icon}
          <span>{label}</span>
        </div>
        <span className="font-semibold text-[#30372F]">
          {value}%
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E8E3D8]">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${value}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

export default function Infrastructure() {
  return (
    <div className="space-y-7">
      <div>
        <p className="text-sm font-medium text-[#7B806F]">
          SYSTEM MANAGEMENT / INFRASTRUCTURE
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[#30372F]">
          Infrastructure
        </h1>
        <p className="mt-2 text-[#77796F]">
          Monitor server health, resource utilization, and infrastructure status.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Servers",
            value: "24",
            icon: <Server size={20} />,
          },
          {
            title: "Operational",
            value: "21",
            icon: <Activity size={20} />,
          },
          {
            title: "Warnings",
            value: "3",
            icon: <AlertTriangle size={20} />,
          },
          {
            title: "Network Status",
            value: "98.9%",
            icon: <Wifi size={20} />,
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-[#E5DFD2] bg-[#FFFCF5] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#77796F]">{item.title}</p>
              <div className="rounded-xl bg-[#E8EDE2] p-2 text-[#3F604A]">
                {item.icon}
              </div>
            </div>
            <h2 className="mt-4 text-3xl font-bold text-[#30372F]">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#30372F]">
            Server Overview
          </h2>
          <span className="text-sm text-[#77796F]">
            4 sample servers
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {infrastructure.map((server, index) => (
            <div
              key={server.id}
              className="rounded-2xl border border-[#E5DFD2] bg-[#FFFCF5] p-6 transition-shadow hover:shadow-md"
              style={{
                animation: "sentinel-bounce 1s ease-in-out infinite",
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex gap-3">
                  <div className="rounded-xl bg-[#E8EDE2] p-3 text-[#3F604A]">
                    <Server size={22} />
                  </div>

                  <div>
                    <h3 className="font-bold text-[#30372F]">
                      {server.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#888A80]">
                      {server.id}
                    </p>
                    <p className="mt-2 text-xs text-[#77796F]">
                      {server.location}
                    </p>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    server.status === "Operational"
                      ? "bg-[#E3EDE1] text-[#3F604A]"
                      : "bg-[#F8E7D8] text-[#B96532]"
                  }`}
                >
                  {server.status}
                </span>
              </div>

              <div className="mt-5 border-t border-[#EAE4D8] pt-2">
                <MetricBar
                  label="CPU Usage"
                  value={server.cpu}
                  icon={<Cpu size={15} />}
                />
                <MetricBar
                  label="Memory Usage"
                  value={server.memory}
                  icon={<MemoryStick size={15} />}
                />
                <MetricBar
                  label="Storage Usage"
                  value={server.storage}
                  icon={<HardDrive size={15} />}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
