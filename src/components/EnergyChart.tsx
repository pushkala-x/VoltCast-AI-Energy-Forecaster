import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { EnergyData } from "../types";
import { format, parseISO } from "date-fns";

interface Props {
  data: EnergyData[];
}

export const EnergyChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-[400px] w-full bg-white/5 p-4 rounded-xl border border-white/10">
      <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 mb-4 italic">
        Energy Consumption Trend (MWh)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorCons" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
          <XAxis
            dataKey="timestamp"
            stroke="#ffffff40"
            fontSize={10}
            tickFormatter={(str) => format(parseISO(str), "HH:mm")}
            minTickGap={30}
          />
          <YAxis
            stroke="#ffffff40"
            fontSize={10}
            tickFormatter={(val) => `${(val / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            itemStyle={{ color: "#fff" }}
            labelFormatter={(label) => format(parseISO(label), "MMM dd, HH:00")}
          />
          <Area
            type="monotone"
            dataKey="consumption"
            stroke="#3b82f6"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorCons)"
            name="Actual"
            isAnimationActive={false}
          />
          <Area
            type="monotone"
            dataKey="predicted"
            stroke="#f59e0b"
            strokeWidth={2}
            strokeDasharray="5 5"
            fillOpacity={1}
            fill="url(#colorPred)"
            name="Forecast"
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
