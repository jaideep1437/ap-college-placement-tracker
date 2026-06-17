import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line, Legend
} from 'recharts';

export function PlacedBarChart({ years }) {
  const data = [...years].reverse().map(y => ({
    year: y.year,
    Placed: y.placed,
    Eligible: y.total_eligible,
  }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="year" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Legend />
        <Bar dataKey="Eligible" fill="#B5D4F4" radius={[4,4,0,0]} />
        <Bar dataKey="Placed"   fill="#185FA5" radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PackageTrendChart({ years }) {
  const data = [...years].reverse().map(y => ({
    year: y.year,
    'Avg (LPA)': y.avg_lpa,
    'Highest (Cr)': y.highest_lpa,
  }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
        <XAxis dataKey="year" tick={{ fontSize: 12 }} />
        <YAxis tick={{ fontSize: 12 }} />
        <Tooltip />
        <Legend />
        <Line type="monotone" dataKey="Avg (LPA)"    stroke="#185FA5" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="Highest (Cr)" stroke="#1D9E75" strokeWidth={2} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}
