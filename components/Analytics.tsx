
import React, { useState } from 'react';
import {
    ResponsiveContainer,
    LineChart, Line,
    XAxis, YAxis,
    CartesianGrid, Tooltip,
    Legend, BarChart,
    Bar, PieChart, Pie, Cell,
} from 'recharts';
import { DollarSignIcon, UsersIcon, BarChartIcon } from './icons';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from '../contexts/LanguageContext';

const Analytics: React.FC = () => {
    const { t } = useTranslation();
    const [timeRange, setTimeRange] = useState('30d');
    const { theme } = useTheme();

    // Mock Data
    const kpiData = [
        { title: t('analytics.kpi.mrr'), value: '435,000 FCFA', change: '+8.2%', icon: <DollarSignIcon className="h-8 w-8 text-green-400"/> },
        { title: t('analytics.kpi.mau'), value: '1,150', change: '+3.1%', icon: <UsersIcon className="h-8 w-8 text-cyan-400"/> },
        { title: t('analytics.kpi.churn'), value: '2.5%', change: '-0.5%', icon: <span className="text-3xl font-bold text-red-400">↯</span> },
        { title: t('analytics.kpi.session'), value: '12m 45s', change: '+1.2%', icon: <BarChartIcon className="h-8 w-8 text-indigo-400"/> },
    ];

    const revenueGrowthData = [
        { name: t('months.jan'), MRR: 280000 },
        { name: t('months.feb'), MRR: 250000 },
        { name: t('months.mar'), MRR: 310000 },
        { name: t('months.apr'), MRR: 350000 },
        { name: t('months.may'), MRR: 390000 },
        { name: t('months.jun'), MRR: 410000 },
        { name: t('months.jul'), MRR: 435000 },
    ];

    const trafficSourceData = [
        { name: t('analytics.traffic.organic'), value: 45 },
        { name: t('analytics.traffic.social'), value: 25 },
        { name: t('analytics.traffic.direct'), value: 20 },
        { name: t('analytics.traffic.referral'), value: 10 },
    ];
    const TRAFFIC_COLORS = ['#34D399', '#60A5FA', '#FBBF24', '#F87171']; // Green, Blue, Amber, Red

    const userDemographicsData = [
        { age: '18-24', count: 350 },
        { age: '25-34', count: 520 },
        { age: '35-44', count: 210 },
        { age: '45+', count: 70 },
    ];

    const topContentData = [
        { id: 'c4', creator: 'Bruce Wayne', type: t('roles.creator'), engagement: '15.2K Likes', revenue: '1.2M FCFA' },
        { id: 'c3', creator: 'Ethan Hunt', type: t('roles.creator'), engagement: '12.8K Likes', revenue: '980K FCFA' },
        { id: 'p1', creator: 'Alice Wonder', type: t('analytics.post'), engagement: '9.5K Likes', revenue: 'N/A' },
        { id: 'c1', creator: 'Alice Wonder', type: t('roles.creator'), engagement: '8.1K Likes', revenue: '750K FCFA' },
    ];

    const tooltipStyle = {
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#0F172A',
        border: `1px solid ${theme === 'light' ? '#E2E8F0' : '#334155'}`,
        color: theme === 'light' ? '#0F172A' : '#E2E8F0'
    };
    const axisStrokeColor = theme === 'light' ? '#64748B' : '#94A3B8';
    const gridStrokeColor = theme === 'light' ? '#E2E8F0' : '#334155';

    const TimeRangeButton: React.FC<{ range: string; label: string }> = ({ range, label }) => (
        <button
            onClick={() => setTimeRange(range)}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors ${
                timeRange === range
                    ? 'bg-brand-accent text-brand-light-text'
                    : 'bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-600'
            }`}
        >
            {label}
        </button>
    );

    return (
        <div className="space-y-8">
            {/* Header and Time Filter */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <h2 className="text-3xl font-serif font-bold text-brand-light-text dark:text-white">{t('analytics.title')}</h2>
                <div className="flex items-center gap-2 p-1 bg-brand-light-card dark:bg-brand-dark-card border border-slate-200 dark:border-slate-700 rounded-lg">
                    <TimeRangeButton range="30d" label={t('analytics.range.30d')} />
                    <TimeRangeButton range="90d" label={t('analytics.range.90d')} />
                    <TimeRangeButton range="all" label={t('analytics.range.all')} />
                </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiData.map(item => <KPICard key={item.title} {...item} />)}
            </div>

            {/* Main Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <ChartCard title={t('analytics.revenueGrowth')}>
                        <ResponsiveContainer>
                            <LineChart data={revenueGrowthData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
                                <XAxis dataKey="name" stroke={axisStrokeColor} />
                                <YAxis stroke={axisStrokeColor} tickFormatter={(value) => `${(value as number / 1000)}k`} />
                                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }} cursor={{ fill: gridStrokeColor }}/>
                                <Legend />
                                <Line type="monotone" dataKey="MRR" stroke="#FBBF24" strokeWidth={3} activeDot={{ r: 8 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>
                <div>
                     <ChartCard title={t('analytics.trafficSources')}>
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={trafficSourceData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                    nameKey="name"
                                >
                                    {trafficSourceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={TRAFFIC_COLORS[index % TRAFFIC_COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }}/>
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>
            </div>
            
            {/* Second Charts/Tables Row */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3">
                    <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 h-full">
                         <h3 className="text-xl font-bold text-brand-light-text dark:text-white mb-6">{t('analytics.topContent')}</h3>
                         <div className="overflow-x-auto">
                            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-300">
                                <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-900/50">
                                    <tr>
                                        <th className="px-4 py-3">{t('analytics.table.creator')}</th>
                                        <th className="px-4 py-3">{t('analytics.table.type')}</th>
                                        <th className="px-4 py-3">{t('analytics.table.engagement')}</th>
                                        <th className="px-4 py-3">{t('analytics.table.revenue')}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topContentData.map(item => (
                                        <tr key={item.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                            <td className="px-4 py-4 font-semibold text-brand-light-text dark:text-white">{item.creator}</td>
                                            <td className="px-4 py-4"><span className={`px-2 py-1 text-xs rounded-full ${item.type === t('roles.creator') ? 'bg-cyan-500/20 text-cyan-300' : 'bg-indigo-500/20 text-indigo-300'}`}>{item.type}</span></td>
                                            <td className="px-4 py-4">{item.engagement}</td>
                                            <td className="px-4 py-4">{item.revenue}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                         </div>
                    </div>
                </div>
                <div className="lg:col-span-2">
                    <ChartCard title={t('analytics.userDemographics')}>
                         <ResponsiveContainer>
                            <BarChart data={userDemographicsData} layout="vertical" margin={{ top: 0, right: 20, left: 10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
                                <XAxis type="number" stroke={axisStrokeColor} />
                                <YAxis type="category" dataKey="age" stroke={axisStrokeColor} width={50}/>
                                <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }} cursor={{fill: gridStrokeColor}}/>
                                <Bar dataKey="count" fill="#60A5FA" />
                            </BarChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>
            </div>

        </div>
    );
};

// Reusable Components
const KPICard: React.FC<{ title: string; value: string; change: string; icon: React.ReactNode }> = ({ title, value, change, icon }) => (
    <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg flex items-center space-x-4 border border-slate-200 dark:border-slate-700">
        <div className="bg-slate-100 dark:bg-slate-900 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-brand-light-text dark:text-white">{value}</p>
            {change && <p className={`text-sm font-semibold ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</p>}
        </div>
    </div>
);

const ChartCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
        <h3 className="text-xl font-bold text-brand-light-text dark:text-white mb-6">{title}</h3>
        <div style={{ width: '100%', height: 300 }}>
            {children}
        </div>
    </div>
);

export default Analytics;