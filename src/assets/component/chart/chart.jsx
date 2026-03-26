import React from "react";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const charts = [
  { name: "TP-Link Archer C54", price: 2450 },
  { name: "Tenda AC7", price: 2600 },
  { name: "Totolink A3002R V4", price: 2800 },
  { name: "Dahua AX15M", price: 3500 },
  { name: "Mercusys MR80X", price: 4200 },
  { name: "Ruijie RG-EW3200GX Pro", price: 7500 }
];

const Chart = () => {
  return (
      <div className="w-11/12 mx-auto mt-24">
      <ResponsiveContainer width='100%' height={600} >
        <LineChart width={500} height={500} data={charts}>
        <XAxis dataKey={'name'} angle={-40} height={80} textAnchor="center" interval={0}></XAxis>
        <YAxis width={'auto'}></YAxis>
        <Tooltip  contentStyle={{ backgroundColor: "#fff", color: "#000" }}
    itemStyle={{ color: "#000" }}
    labelStyle={{ color: "#605dff" }}></Tooltip>
        <CartesianGrid stroke="#ccc"></CartesianGrid>
        <Line type='monotone'dataKey={'price'}></Line>
      </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;