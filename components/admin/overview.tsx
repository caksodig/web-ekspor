import { prisma } from "@/lib/prisma";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export async function Overview() {
  // Example data - you can modify this to show real data from your database
  const data = [
    {
      name: "Jan",
      inquiries: 12,
    },
    {
      name: "Feb",
      inquiries: 18,
    },
    {
      name: "Mar",
      inquiries: 24,
    },
    {
      name: "Apr",
      inquiries: 27,
    },
    {
      name: "May",
      inquiries: 21,
    },
    {
      name: "Jun",
      inquiries: 32,
    },
  ];

  return (
    <ResponsiveContainer width="100%" height={350}>
      <BarChart data={data}>
        <XAxis
          dataKey="name"
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="#888888"
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip />
        <Bar
          dataKey="inquiries"
          fill="currentColor"
          radius={[4, 4, 0, 0]}
          className="fill-primary"
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
