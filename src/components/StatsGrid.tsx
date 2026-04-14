import React from "react";
import { Zap, TrendingUp, AlertTriangle, Clock } from "lucide-react";
import { EnergyData } from "../types";

interface Props {
  data: EnergyData[];
}

export const StatsGrid: React.FC<Props> = ({ data }) => {
  const current = data[data.length - 1]?.consumption || 0;
  const prev = data[data.length - 2]?.consumption || 0;
  const diff = current - prev;
  const percent = ((diff / prev) * 100).toFixed(1);

  const stats = [
    {
      label: "Current Load",
      value: `${(current / 1000).toFixed(1)}k`,
      unit: "MWh",
      icon: Zap,
      color: "text-blue-400",
    },
    {
      label: "Trend (1h)",
      value: `${diff > 0 ? "+" : ""}${percent}%`,
      unit: diff > 0 ? "Increasing" : "Decreasing",
      icon: TrendingUp,
      color: diff > 0 ? "text-orange-400" : "text-green-400",
    },
    {
      label: "Grid Status",
      value: current > 42000 ? "Peak" : "Normal",
      unit: current > 42000 ? "High Load" : "Stable",
      icon: AlertTriangle,
      color: current > 42000 ? "text-red-400" : "text-emerald-400",
    },
    {
      label: "Last Update",
      value: "Live",
      unit: "Real-time sync",
      icon: Clock,
      color: "text-purple-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <div
          key={i}
          className="bg-white/5 border border-white/10 p-4 rounded-xl flex items-start justify-between"
        >
          <div>
            <p className="text-[10px] font-mono uppercase tracking-widest text-white/40 mb-1">
              {stat.label}
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-semibold text-white">
                {stat.value}
              </span>
              <span className="text-[10px] text-white/30">{stat.unit}</span>
            </div>
          </div>
          <stat.icon className={`w-5 h-5 ${stat.color} opacity-80`} />
        </div>
      ))}
    </div>
  );
};
