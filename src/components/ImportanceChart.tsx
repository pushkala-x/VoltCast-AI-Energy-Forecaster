import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { FeatureImportance } from "../types";

interface Props {
  data: FeatureImportance[];
}

export const ImportanceChart: React.FC<Props> = ({ data }) => {
  return (
    <div className="h-[300px] w-full bg-white/5 p-4 rounded-xl border border-white/10">
      <h3 className="text-sm font-mono uppercase tracking-wider text-white/50 mb-4 italic">
        Feature Importance (XGBoost)
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 40 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" horizontal={false} />
          <XAxis type="number" stroke="#ffffff40" fontSize={10} hide />
          <YAxis
            dataKey="name"
            type="category"
            stroke="#ffffff40"
            fontSize={10}
            width={80}
          />
          <Tooltip
            cursor={{ fill: "transparent" }}
            contentStyle={{
              backgroundColor: "#1a1a1a",
              border: "1px solid #333",
              borderRadius: "8px",
              fontSize: "12px",
            }}
          />
          <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fillOpacity={1 - index * 0.1} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
