
import { useState } from 'react'
import {
  LayoutDashboard,
  Server,
  Activity,
  AlertTriangle,
  ShieldCheck,
  ClipboardList,
  Search,
  Bell,
  ArrowUpRight,
  ArrowDownRight,
  Cpu,
  MemoryStick,
  Clock,
  CheckCircle2,
  Circle,
  Zap,
  Leaf,
  Menu,
  X,
  ChevronRight,
  RefreshCw,
  HardDrive,
  Globe,
  Database,
  Wifi,
  MoreHorizontal,
  Eye,
  History,
} from 'lucide-react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const navigation = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Infrastructure', icon: Server },
  { name: 'Monitoring', icon: Activity },
  { name: 'Incidents', icon: AlertTriangle, badge: '3' },
  { name: 'Recovery Plans', icon: ShieldCheck },
  { name: 'Audit Logs', icon: ClipboardList },
]

const chartData = [
  { time: '09:00', cpu: 35, memory: 48 },
  { time: '10:00', cpu: 42, memory: 52 },
  { time: '11:00', cpu: 38, memory: 49 },
  { time: '12:00', cpu: 55, memory: 58 },
  { time: '13:00', cpu: 48, memory: 61 },
  { time: '14:00', cpu: 68, memory: 65 },
  { time: '15:00', cpu: 52, memory: 60 },
  { time: '16:00', cpu: 45, memory: 56 },
  { time: '17:00', cpu: 58, memory: 63 },
  { time: '18:00', cpu: 42, memory: 59 },
]

const activities = [
  {
    title: 'Database cluster optimized',
    description: 'AI Agent • Production DB',
    time: '2 min ago',
    status: 'Completed',
  },
  {
    title: 'Memory threshold detected',
    description: 'Monitoring Agent • Server 08',
    time: '8 min ago',
    status: 'Investigating',
  },
  {
    title: 'Security scan completed',
    description: 'Security Agent • All servers',
    time: '14 min ago',
    status: 'Completed',
  },
  {
    title: 'Backup successfully verified',
    description: 'Recovery Agent • Cloud storage',
    time: '21 min ago',
    status: 'Completed',
  },
]

const servers = [
  {
    id: 'SRV-001',
    name: 'Production Cluster',
    type: 'Application Server',
    location: 'Mumbai, India',
    cpu: 42,
    memory: 68,
    status: 'Healthy',
    icon: Server,
  },
  {
    id: 'SRV-002',
    name: 'Database Cluster',
    type: 'Database Server',
    location: 'Chennai, India',
    cpu: 78,
    memory: 82,
    status: 'Warning',
    icon: Database,
  },
  {
    id: 'SRV-003',
    name: 'Cloud Infrastructure',
    type: 'Cloud Instance',
    location: 'Bangalore, India',
    cpu: 35,
    memory: 56,
    status: 'Healthy',
    icon: Globe,
  },
  {
    id: 'SRV-004',
    name: 'Backup Server',
    type: 'Storage Server',
    location: 'Hyderabad, India',
    cpu: 28,
    memory: 45,
    status: 'Healthy',
    icon: HardDrive,
  },
  {
    id: 'SRV-005',
    name: 'Monitoring Node',
    type: 'Monitoring Server',
    location: 'Pune, India',
    cpu: 65,
    memory: 71,
    status: 'Warning',
    icon: Activity,
  },
]

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Healthy: 'bg-[#e8eee2] text-[#3F604A]',
    Warning: 'bg-[#f5e5d9] text-[#D97842]',
    Critical: 'bg-red-100 text-red-700',
    Completed: 'bg-[#e8eee2] text-[#3F604A]',
    Investigating: 'bg-[#f5e5d9] text-[#D97842]',
    Resolved: 'bg-[#e8eee2] text-[#3F604A]',
    Active: 'bg-[#e8eee2] text-[#3F604A]',
    Pending: 'bg-[#f5e5d9] text-[#D97842]',
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
        styles[status] || 'bg-gray-100 text-gray-600'
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  )
}

function MetricCard({
  title,
  value,
  subtitle,
  trend,
  trendDirection,
  icon: Icon,
  accent = 'green',
}: {
  title: string
  value: string
  subtitle: string
  trend: string
  trendDirection: 'up' | 'down'
  icon: any
  accent?: 'green' | 'orange'
}) {
  const accentColor =
    accent === 'orange' ? '#D97842' : '#3F604A'

  const accentBg =
    accent === 'orange' ? '#f5e5d9' : '#e8eee2'

  return (
    <div className="rounded-[22px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3F604A]/5">
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-bold text-[#899586]">
          {title}
        </span>

        <div
          className="rounded-xl p-2.5"
          style={{ backgroundColor: accentBg, color: accentColor }}
        >
          <Icon size={19} />
        </div>
      </div>

      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-extrabold tracking-tight md:text-4xl">
          {value}
        </h3>

        <span
          className="flex items-center gap-1 text-xs font-extrabold"
          style={{ color: accentColor }}
        >
          {trendDirection === 'up' ? (
            <ArrowUpRight size={14} />
          ) : (
            <ArrowDownRight size={14} />
          )}
          {trend}
        </span>
      </div>

      <p className="mt-3 text-xs text-[#899586]">
        {subtitle}
      </p>
    </div>
  )
}

function StatusBanner({
  scanning,
  onScan,
}: {
  scanning: boolean
  onScan: () => void
}) {
  return (
    <section className="flex flex-col justify-between gap-4 rounded-[22px] border border-[#d4e1d1] bg-[#e8eee2] p-5 md:flex-row md:items-center md:px-7">
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#d4e1d1] text-[#3F604A]">
          <CheckCircle2 size={24} />
        </div>

        <div>
          <h3 className="font-extrabold text-[#3F604A]">
            All Monitoring Systems Operational
          </h3>
          <p className="text-sm text-[#73816f]">
            All monitoring agents are reporting normally.
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-full bg-[#FCFAF3] px-3 py-2 text-xs font-bold text-[#3F604A]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#3F604A]" />
          Demo Environment
        </div>

        <button
          onClick={onScan}
          disabled={scanning}
          className="flex items-center gap-2 rounded-xl bg-[#3F604A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304b39] disabled:opacity-60"
        >
          <RefreshCw
            size={14}
            className={scanning ? 'animate-spin' : ''}
          />
          {scanning ? 'Scanning...' : 'Run Scan'}
        </button>
      </div>
    </section>
  )
}

function PerformanceChart() {
  return (
    <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold">
            Infrastructure Performance
          </h3>
          <p className="text-sm text-[#899586]">
            Resource utilization over time
          </p>
        </div>

        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 text-xs font-bold">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3F604A]" />
            CPU
          </span>
          <span className="flex items-center gap-2 text-xs font-bold">
            <span className="h-2.5 w-2.5 rounded-full bg-[#D97842]" />
            Memory
          </span>
        </div>
      </div>

      <div className="h-[280px] w-full md:h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={chartData}
            margin={{ top: 10, right: 5, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient
                id="cpuGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#3F604A" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3F604A" stopOpacity={0} />
              </linearGradient>

              <linearGradient
                id="memoryGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#D97842" stopOpacity={0.2} />
                <stop offset="95%" stopColor="#D97842" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#e7e5da"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#899586', fontSize: 11 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#899586', fontSize: 11 }}
              tickFormatter={(value) => `${value}%`}
            />

            <Tooltip
              contentStyle={{
                backgroundColor: '#FCFAF3',
                border: '1px solid #dce2d5',
                borderRadius: '14px',
                fontSize: '12px',
              }}
              formatter={(value) => [`${value}%`]}
            />

            <Area
              type="monotone"
              dataKey="cpu"
              stroke="#3F604A"
              strokeWidth={3}
              fill="url(#cpuGradient)"
              name="CPU"
            />

            <Area
              type="monotone"
              dataKey="memory"
              stroke="#D97842"
              strokeWidth={3}
              fill="url(#memoryGradient)"
              name="Memory"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

function InfrastructurePage() {
  const [filter, setFilter] = useState('All Servers')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredServers = servers.filter((server) => {
    const matchesFilter =
      filter === 'All Servers' ||
      (filter === 'Healthy' && server.status === 'Healthy') ||
      (filter === 'Warning' && server.status === 'Warning')

    const matchesSearch =
      server.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      server.id.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-7">
      {/* INFRASTRUCTURE SUMMARY */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Servers"
          value="24"
          subtitle="Across all environments"
          trend="2.4%"
          trendDirection="up"
          icon={Server}
        />

        <MetricCard
          title="Healthy Servers"
          value="22"
          subtitle="91.7% of infrastructure"
          trend="Stable"
          trendDirection="down"
          icon={CheckCircle2}
        />

        <MetricCard
          title="Degraded Servers"
          value="2"
          subtitle="Requires attention"
          trend="8.3%"
          trendDirection="up"
          icon={AlertTriangle}
          accent="orange"
        />

        <MetricCard
          title="Network Status"
          value="Online"
          subtitle="All network nodes connected"
          trend="99.9%"
          trendDirection="up"
          icon={Wifi}
        />
      </section>

      {/* SERVER MANAGEMENT */}
      <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-extrabold">
              Server Management
            </h3>
            <p className="text-sm text-[#899586]">
              Monitor and manage your infrastructure instances
            </p>
          </div>

          
<button
  onClick={() => window.location.reload()}
  className="flex items-center gap-2 rounded-xl bg-[#3F604A] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#304b39]"
>
  <RefreshCw size={15} />
  Refresh Servers
</button>

        </div>

        {/* FILTERS */}
        <div className="mb-6 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#899586]"
            />

            <input
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search servers..."
              className="w-full rounded-xl border border-[#e3e2d7] bg-[#F5F0E4] py-3 pl-10 pr-4 text-sm outline-none transition focus:border-[#3F604A]"
            />
          </div>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="rounded-xl border border-[#e3e2d7] bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#3F604A] outline-none"
          >
            <option>All Servers</option>
            <option>Healthy</option>
            <option>Warning</option>
          </select>
        </div>

        {/* SERVER CARDS */}
        <div className="space-y-3">
          {filteredServers.map((server) => {
            const Icon = server.icon

            return (
              <div
                key={server.id}
                className="flex flex-col gap-4 rounded-2xl border border-[#e3e2d7] bg-[#F5F0E4]/60 p-4 transition hover:border-[#c5d3c0] md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8eee2] text-[#3F604A]">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold">
                      {server.name}
                    </h4>

                    <p className="text-xs text-[#899586]">
                      {server.id} · {server.type}
                    </p>

                    <p className="mt-1 text-xs text-[#899586]">
                      <Globe size={12} className="mr-1 inline" />
                      {server.location}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 md:w-[260px]">
                  <div>
                    <div className="mb-2 flex justify-between text-xs font-bold">
                      <span className="text-[#899586]">CPU</span>
                      <span>{server.cpu}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#e8eee2]">
                      <div
                        className="h-full rounded-full bg-[#3F604A]"
                        style={{ width: `${server.cpu}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 flex justify-between text-xs font-bold">
                      <span className="text-[#899586]">Memory</span>
                      <span>{server.memory}%</span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-[#f5e5d9]">
                      <div
                        className="h-full rounded-full bg-[#D97842]"
                        style={{ width: `${server.memory}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 md:justify-end">
                  <StatusBadge status={server.status} />

                  <button
                    title="Server actions"
                    className="rounded-lg p-2 text-[#899586] transition hover:bg-[#e8eee2] hover:text-[#3F604A]"
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            )
          })}

          {filteredServers.length === 0 && (
            <div className="py-12 text-center text-sm text-[#899586]">
              No servers found.
            </div>
          )}
        </div>
      </section>

      {/* INFRASTRUCTURE DETAILS */}
      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        <div className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
          <div className="mb-6">
            <h3 className="text-lg font-extrabold">
              Infrastructure Distribution
            </h3>
            <p className="text-sm text-[#899586]">
              Server deployment locations
            </p>
          </div>

          <div className="space-y-5">
            {[
              { name: 'Mumbai Region', value: 35 },
              { name: 'Chennai Region', value: 25 },
              { name: 'Bangalore Region', value: 25 },
              { name: 'Other Regions', value: 15 },
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-bold">{item.name}</span>
                  <span className="font-extrabold text-[#647363]">
                    {item.value}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#e8eee2]">
                  <div
                    className="h-full rounded-full bg-[#3F604A]"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
          <div className="mb-6">
            <h3 className="text-lg font-extrabold">
              Infrastructure Insights
            </h3>
            <p className="text-sm text-[#899586]">
              AI-generated infrastructure observations
            </p>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl bg-[#e8eee2] p-4">
              <div className="mb-2 flex items-center gap-2 text-[#3F604A]">
                <CheckCircle2 size={18} />
                <span className="text-sm font-extrabold">
                  Infrastructure Stable
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#73816f]">
                Most infrastructure instances are operating within
                normal resource limits.
              </p>
            </div>

            <div className="rounded-2xl bg-[#f5e5d9] p-4">
              <div className="mb-2 flex items-center gap-2 text-[#D97842]">
                <AlertTriangle size={18} />
                <span className="text-sm font-extrabold">
                  Resource Attention Required
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[#9b6b4b]">
                Two servers have elevated resource utilization.
                Review them before performance degradation occurs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function MonitoringPage() {
  return (
    <div className="space-y-7">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="CPU Usage"
          value="48.6%"
          subtitle="Average utilization"
          trend="4.2%"
          trendDirection="down"
          icon={Cpu}
        />

        <MetricCard
          title="Memory Usage"
          value="67.2%"
          subtitle="Average consumption"
          trend="1.8%"
          trendDirection="up"
          icon={MemoryStick}
          accent="orange"
        />

        <MetricCard
          title="Network Traffic"
          value="1.24 GB"
          subtitle="Incoming traffic"
          trend="3.1%"
          trendDirection="up"
          icon={Wifi}
        />

        <MetricCard
          title="System Uptime"
          value="99.98%"
          subtitle="Last 30 days"
          trend="0.02%"
          trendDirection="up"
          icon={Clock}
        />
      </section>

      <PerformanceChart />

      <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
        <h3 className="mb-5 text-lg font-extrabold">
          Monitoring Services
        </h3>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { name: 'CPU Monitoring', icon: Cpu },
            { name: 'Memory Monitoring', icon: MemoryStick },
            { name: 'Network Monitoring', icon: Wifi },
          ].map((service) => {
            const Icon = service.icon

            return (
              <div
                key={service.name}
                className="flex items-center justify-between rounded-2xl border border-[#e3e2d7] p-4"
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} className="text-[#3F604A]" />
                  <span className="text-sm font-bold">
                    {service.name}
                  </span>
                </div>

                <StatusBadge status="Active" />
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

function IncidentsPage() {
  const [incidentFilter, setIncidentFilter] = useState('All Incidents')

  const incidents = [
    {
      id: 'INC-001',
      title: 'High memory utilization',
      server: 'Database Cluster',
      severity: 'Critical',
      status: 'Investigating',
      time: '8 min ago',
    },
    {
      id: 'INC-002',
      title: 'CPU threshold exceeded',
      server: 'Monitoring Node',
      severity: 'Warning',
      status: 'Pending',
      time: '15 min ago',
    },
    {
      id: 'INC-003',
      title: 'Network latency detected',
      server: 'Production Cluster',
      severity: 'Warning',
      status: 'Resolved',
      time: '32 min ago',
    },
  ]

  const filteredIncidents =
    incidentFilter === 'All Incidents'
      ? incidents
      : incidents.filter((item) => item.status === incidentFilter)

  return (
    <div className="space-y-7">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Total Incidents"
          value="3"
          subtitle="Current incident records"
          trend="Today"
          trendDirection="up"
          icon={AlertTriangle}
          accent="orange"
        />

        <MetricCard
          title="Investigating"
          value="1"
          subtitle="Under active analysis"
          trend="Active"
          trendDirection="down"
          icon={Activity}
        />

        <MetricCard
          title="Resolved"
          value="1"
          subtitle="Successfully mitigated"
          trend="Resolved"
          trendDirection="up"
          icon={CheckCircle2}
        />
      </section>

      <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
        <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h3 className="text-lg font-extrabold">
              Incident Management
            </h3>
            <p className="text-sm text-[#899586]">
              Detect, investigate and resolve infrastructure incidents
            </p>
          </div>

          <select
            value={incidentFilter}
            onChange={(e) => setIncidentFilter(e.target.value)}
            className="rounded-xl border border-[#e3e2d7] bg-[#F5F0E4] px-4 py-3 text-sm font-bold text-[#3F604A]"
          >
            <option>All Incidents</option>
            <option>Investigating</option>
            <option>Pending</option>
            <option>Resolved</option>
          </select>
        </div>

        <div className="space-y-3">
          {filteredIncidents.map((incident) => (
            <div
              key={incident.id}
              className="flex flex-col gap-4 rounded-2xl border border-[#e3e2d7] p-4 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#f5e5d9] p-3 text-[#D97842]">
                  <AlertTriangle size={20} />
                </div>

                <div>
                  <h4 className="text-sm font-extrabold">
                    {incident.title}
                  </h4>
                  <p className="text-xs text-[#899586]">
                    {incident.id} · {incident.server}
                  </p>
                  <p className="mt-1 text-xs text-[#899586]">
                    {incident.time}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge status={incident.severity} />
                <StatusBadge status={incident.status} />

                <button className="rounded-lg p-2 text-[#899586] hover:bg-[#e8eee2]">
                  <Eye size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function RecoveryPlansPage() {
  const plans = [
    {
      name: 'Database Recovery',
      description: 'Restore database services from verified backups.',
      type: 'Database',
      status: 'Active',
      duration: '12 minutes',
    },
    {
      name: 'Server Restart Protocol',
      description: 'Restart degraded instances and verify system health.',
      type: 'Infrastructure',
      status: 'Active',
      duration: '5 minutes',
    },
    {
      name: 'Network Failover',
      description: 'Switch traffic to the backup network infrastructure.',
      type: 'Network',
      status: 'Pending',
      duration: '3 minutes',
    },
  ]

  return (
    <div className="space-y-7">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Recovery Plans"
          value="12"
          subtitle="Configured recovery plans"
          trend="Available"
          trendDirection="up"
          icon={ShieldCheck}
        />

        <MetricCard
          title="Automated Plans"
          value="8"
          subtitle="Autonomous execution enabled"
          trend="66.7%"
          trendDirection="up"
          icon={Zap}
        />

        <MetricCard
          title="Successful Recoveries"
          value="98.4%"
          subtitle="Historical success rate"
          trend="Stable"
          trendDirection="up"
          icon={CheckCircle2}
        />
      </section>

      <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
        <div className="mb-6">
          <h3 className="text-lg font-extrabold">
            Recovery Plan Center
          </h3>
          <p className="text-sm text-[#899586]">
            Autonomous incident remediation workflows
          </p>
        </div>

        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl border border-[#e3e2d7] p-5"
            >
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-[#e8eee2] p-3 text-[#3F604A]">
                    <ShieldCheck size={21} />
                  </div>

                  <div>
                    <h4 className="text-sm font-extrabold">
                      {plan.name}
                    </h4>
                    <p className="mt-1 text-xs text-[#899586]">
                      {plan.description}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-[#e8eee2] px-3 py-1 text-xs font-bold text-[#3F604A]">
                    {plan.type}
                  </span>

                  <StatusBadge status={plan.status} />

                  <button className="rounded-xl bg-[#3F604A] px-4 py-2 text-xs font-bold text-white hover:bg-[#304b39]">
                    View Plan
                  </button>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-xs text-[#899586]">
                <Clock size={14} />
                Estimated execution: {plan.duration}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function AuditLogsPage() {
  const logs = [
    {
      action: 'Database cluster optimized',
      actor: 'AI Agent',
      target: 'Production DB',
      time: '2 min ago',
      status: 'Completed',
    },
    {
      action: 'Memory threshold detected',
      actor: 'Monitoring Agent',
      target: 'Server 08',
      time: '8 min ago',
      status: 'Investigating',
    },
    {
      action: 'Security scan completed',
      actor: 'Security Agent',
      target: 'All servers',
      time: '14 min ago',
      status: 'Completed',
    },
    {
      action: 'Backup successfully verified',
      actor: 'Recovery Agent',
      target: 'Cloud storage',
      time: '21 min ago',
      status: 'Completed',
    },
  ]

  return (
    <div className="space-y-7">
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <MetricCard
          title="Total Activities"
          value="1,284"
          subtitle="Recorded system events"
          trend="12%"
          trendDirection="up"
          icon={ClipboardList}
        />

        <MetricCard
          title="AI Operations"
          value="864"
          subtitle="Autonomous agent activities"
          trend="8.4%"
          trendDirection="up"
          icon={Zap}
        />

        <MetricCard
          title="Security Events"
          value="42"
          subtitle="Recorded security activities"
          trend="2.1%"
          trendDirection="down"
          icon={ShieldCheck}
        />
      </section>

      <section className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
        <div className="mb-6">
          <h3 className="text-lg font-extrabold">
            System Audit Trail
          </h3>
          <p className="text-sm text-[#899586]">
            Track all autonomous and administrative operations
          </p>
        </div>

        <div className="space-y-4">
          {logs.map((log) => (
            <div
              key={log.action}
              className="flex items-start gap-4 rounded-2xl border border-[#e3e2d7] p-4"
            >
              <div className="rounded-xl bg-[#e8eee2] p-3 text-[#3F604A]">
                <History size={19} />
              </div>

              <div className="min-w-0 flex-1">
                <h4 className="text-sm font-extrabold">
                  {log.action}
                </h4>
                <p className="mt-1 text-xs text-[#899586]">
                  {log.actor} · {log.target}
                </p>
                <p className="mt-2 text-xs text-[#899586]">
                  {log.time}
                </p>
              </div>

              <StatusBadge status={log.status} />
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

function OverviewPage({
  scanning,
  onScan,
  setActivePage,
}: {
  scanning: boolean
  onScan: () => void
  setActivePage: (page: string) => void
}) {
  return (
    <div className="space-y-7">
      <StatusBanner scanning={scanning} onScan={onScan} />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Active Servers"
          value="24"
          subtitle="22 healthy · 2 degraded"
          trend="2.4%"
          trendDirection="up"
          icon={Server}
        />

        <MetricCard
          title="CPU Utilization"
          value="48.6%"
          subtitle="Across all instances"
          trend="4.2%"
          trendDirection="down"
          icon={Cpu}
        />

        <MetricCard
          title="Memory Usage"
          value="67.2%"
          subtitle="Average consumption"
          trend="1.8%"
          trendDirection="up"
          icon={MemoryStick}
          accent="orange"
        />

        <MetricCard
          title="System Uptime"
          value="99.98%"
          subtitle="Last 30 days"
          trend="0.02%"
          trendDirection="up"
          icon={Clock}
        />
      </section>

      <PerformanceChart />

      <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
        {/* INFRASTRUCTURE HEALTH */}
        <div className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold">
                Infrastructure Health
              </h3>
              <p className="text-sm text-[#899586]">
                Current server status
              </p>
            </div>

            <button
              onClick={() => setActivePage('Infrastructure')}
              className="rounded-xl bg-[#e8eee2] p-2 text-[#3F604A] hover:bg-[#dce5d7]"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="space-y-5">
            {[
              { name: 'Production Cluster', value: 92 },
              { name: 'Database Cluster', value: 78 },
              { name: 'Cloud Infrastructure', value: 86 },
            ].map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-bold">{item.name}</span>
                  <span className="font-extrabold text-[#647363]">
                    {item.value}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-[#e8eee2]">
                  <div
                    className="h-full rounded-full bg-[#3F604A] transition-all duration-700"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setActivePage('Infrastructure')}
            className="mt-6 flex items-center gap-2 text-xs font-extrabold text-[#3F604A] hover:underline"
          >
            View All Servers
            <ChevronRight size={14} />
          </button>
        </div>

        {/* AI ACTIVITY */}
        <div className="rounded-[24px] border border-[#e3e2d7] bg-[#FCFAF3] p-5 md:p-7">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-extrabold">
                AI Agent Activity
              </h3>
              <p className="text-sm text-[#899586]">
                Recent autonomous operations
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#e8eee2] px-3 py-2 text-xs font-extrabold text-[#3F604A]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#3F604A]" />
              Live
            </div>
          </div>

          <div className="space-y-5">
            {activities.map((activity) => (
              <div key={activity.title} className="flex gap-3">
                <div
                  className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    activity.status === 'Completed'
                      ? 'bg-[#e8eee2] text-[#3F604A]'
                      : 'bg-[#f5e5d9] text-[#D97842]'
                  }`}
                >
                  {activity.status === 'Completed' ? (
                    <CheckCircle2 size={17} />
                  ) : (
                    <Activity size={17} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-extrabold">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-xs text-[#899586]">
                    {activity.description}
                  </p>
                </div>

                <span className="shrink-0 text-[10px] font-bold text-[#899586]">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Overview')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [scanning, setScanning] = useState(false)

  const pageTitle =
    activePage === 'Overview'
      ? 'Infrastructure Overview'
      : activePage

  const handleScan = () => {
    if (scanning) return

    setScanning(true)

    setTimeout(() => {
      setScanning(false)
    }, 2000)
  }

  const renderPage = () => {
    switch (activePage) {
      case 'Overview':
        return (
          <OverviewPage
            scanning={scanning}
            onScan={handleScan}
            setActivePage={setActivePage}
          />
        )

      case 'Infrastructure':
        return <InfrastructurePage />

      case 'Monitoring':
        return <MonitoringPage />

      case 'Incidents':
        return <IncidentsPage />

      case 'Recovery Plans':
        return <RecoveryPlansPage />

      case 'Audit Logs':
        return <AuditLogsPage />

      default:
        return <OverviewPage
          scanning={scanning}
          onScan={handleScan}
          setActivePage={setActivePage}
        />
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F0E4] text-[#252821]">
      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[250px] flex-col border-r border-[#dce2d5] bg-[#e8eee2] transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0`}
      >
        {/* BRAND */}
        <div className="flex h-[90px] items-center gap-3 px-7">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#3F604A] text-[#F5F0E4]">
            <Leaf size={23} />
          </div>

          <div>
            <h1 className="text-xl font-extrabold tracking-tight">
              SENTINEL
            </h1>
            <p className="text-xs text-[#73816f]">
              AI Operations Platform
            </p>
          </div>

          <button
            onClick={() => setSidebarOpen(false)}
            className="ml-auto lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* NAVIGATION */}
        <div className="px-4 pt-5">
          <p className="mb-4 px-3 text-[11px] font-extrabold uppercase tracking-[2px] text-[#899586]">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name)
                    setSidebarOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-[#3F604A] text-[#F5F0E4] shadow-md shadow-[#3F604A]/10'
                      : 'text-[#647363] hover:bg-[#dce5d7] hover:text-[#3F604A]'
                  }`}
                >
                  <Icon size={18} strokeWidth={2} />
                  <span>{item.name}</span>

                  {item.badge && (
                    <span className="ml-auto rounded-full bg-[#D97842] px-2 py-0.5 text-[10px] font-extrabold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        {/* SIDEBAR FOOTER */}
        <div className="mt-auto p-4">
          <div className="rounded-2xl bg-[#dce5d7] p-4">
            <div className="mb-3 flex items-center gap-2">
              <Zap size={16} className="text-[#D97842]" />
              <span className="text-xs font-extrabold">
                AI Autonomous Mode
              </span>
            </div>

            <p className="mb-3 text-xs leading-relaxed text-[#73816f]">
              Sentinel agents are actively monitoring your infrastructure.
            </p>

            <div className="flex items-center gap-2 text-xs font-bold text-[#3F604A]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#3F604A]" />
              System Active
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#A8B9A5] font-extrabold text-[#3F604A]">
              SA
            </div>

            <div>
              <p className="text-sm font-extrabold">
                Sentinel Admin
              </p>
              <p className="text-xs text-[#899586]">
                Operations Team
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[250px]">
        {/* TOPBAR */}
        <header className="sticky top-0 z-30 flex min-h-[90px] items-center justify-between border-b border-[#e3e2d7] bg-[#F5F0E4]/95 px-5 backdrop-blur-xl md:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl p-2 hover:bg-[#e8eee2] lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <div className="mb-1 flex items-center gap-2 text-xs text-[#899586]">
                Workspace
                <ChevronRight size={12} />
                <span className="font-bold text-[#3F604A]">
                  {activePage}
                </span>
              </div>

              <h2 className="text-xl font-extrabold md:text-2xl">
                {pageTitle}
              </h2>

              <p className="hidden text-sm text-[#899586] sm:block">
                Monitor system health and autonomous incident response.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button className="rounded-xl border border-[#e3e2d7] bg-[#FCFAF3] p-2.5 text-[#647363] transition hover:bg-[#e8eee2]">
              <Search size={19} />
            </button>

            <button className="relative rounded-xl border border-[#e3e2d7] bg-[#FCFAF3] p-2.5 text-[#647363] transition hover:bg-[#e8eee2]">
              <Bell size={19} />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#D97842]" />
            </button>

            <div className="hidden h-9 w-px bg-[#e3e2d7] md:block" />

            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#dce5d7] font-extrabold text-[#3F604A]">
                S
              </div>

              <div>
                <p className="text-xs font-extrabold">
                  Sentinel Admin
                </p>
                <p className="text-[10px] text-[#899586]">
                  Operations
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="space-y-7 p-5 md:p-9">
          {renderPage()}

          {/* FOOTER */}
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e3e2d7] py-5 text-xs text-[#899586]">
            <p>© 2026 SENTINEL AI Operations Platform</p>

            <div className="flex items-center gap-2 font-bold text-[#3F604A]">
              <Circle size={8} fill="currentColor" />
              All systems operational
            </div>
          </footer>
        </div>
      </main>
    </div>
  )
}

export default App
