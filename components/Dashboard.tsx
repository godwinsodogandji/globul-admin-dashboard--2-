
import React from 'react';
import { 
    ResponsiveContainer, 
    LineChart, Line, 
    XAxis, YAxis, 
    CartesianGrid, Tooltip, 
    Legend, BarChart, 
    Bar, PieChart, Pie, Cell 
} from 'recharts';
import { UsersIcon, FileTextIcon } from './icons';
import type { ViewType } from '../types';
import { useTheme } from '../contexts/ThemeContext';
import { useTranslation } from '../contexts/LanguageContext';

const Dashboard: React.FC<{ setCurrentView: (view: ViewType) => void }> = ({ setCurrentView }) => {
    const { theme } = useTheme();
    const { t } = useTranslation();

    const kpiData = [
        { title: t('dashboard.kpi.totalUsers'), value: '1,250', change: '+5.4%', icon: <UsersIcon className="h-8 w-8 text-brand-accent"/> },
        { title: t('dashboard.kpi.totalCreators'), value: '75', change: '+2', icon: <UsersIcon className="h-8 w-8 text-cyan-400"/> },
        { title: t('dashboard.kpi.monthlyRevenue'), value: '$12,850', change: '+12.1%', icon: <span className="text-2xl font-bold text-green-400">$</span> },
        { title: t('dashboard.kpi.pendingPosts'), value: '12', change: '', icon: <FileTextIcon className="h-8 w-8 text-yellow-400"/> },
    ];

    const userGrowthData = [
        { name: t('months.jan'), users: 400 },
        { name: t('months.feb'), users: 300 },
        { name: t('months.mar'), users: 500 },
        { name: t('months.apr'), users: 780 },
        { name: t('months.may'), users: 650 },
        { name: t('months.jun'), users: 920 },
        { name: t('months.jul'), users: 1250 },
    ];

    const topCreatorsData = [
        { name: 'Alex Ray', revenue: 4200 },
        { name: 'Jenna Stone', revenue: 3100 },
        { name: 'Marcus Cole', revenue: 2800 },
        { name: 'Eliza Vance', revenue: 2200 },
        { name: 'Leo Finch', revenue: 1500 },
    ];

    const subscriptionBreakdownData = [
        { name: t('plans.standard'), value: 400 },
        { name: t('plans.premium'), value: 300 },
        { name: t('plans.vip'), value: 150 },
    ];
    const COLORS = ['#FBBF24', '#34D399', '#60A5FA'];

    const tooltipStyle = {
        backgroundColor: theme === 'light' ? '#FFFFFF' : '#0F172A',
        border: `1px solid ${theme === 'light' ? '#E2E8F0' : '#334155'}`,
        color: theme === 'light' ? '#0F172A' : '#E2E8F0'
    };
    const axisStrokeColor = theme === 'light' ? '#64748B' : '#94A3B8';
    const gridStrokeColor = theme === 'light' ? '#E2E8F0' : '#334155';
    
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiData.map(item => <KPICard key={item.title} {...item} />)}
            </div>

            <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <h2 className="text-xl font-bold mb-4 text-brand-light-text dark:text-white">{t('dashboard.userGrowth')}</h2>
                    <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={userGrowthData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
                        <XAxis dataKey="name" stroke={axisStrokeColor} />
                        <YAxis stroke={axisStrokeColor} />
                        <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }}/>
                        <Legend />
                        <Line type="monotone" dataKey="users" stroke="#FBBF24" strokeWidth={2} activeDot={{ r: 8 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold mb-4 text-brand-light-text dark:text-white">{t('dashboard.topCreators')}</h2>
                    <ResponsiveContainer width="100%" height={350}>
                        <BarChart data={topCreatorsData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke={gridStrokeColor} />
                            <XAxis type="number" stroke={axisStrokeColor} />
                            <YAxis type="category" dataKey="name" stroke={axisStrokeColor} width={80} tick={{ fontSize: 12 }}/>
                            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }} cursor={{fill: gridStrokeColor}}/>
                            <Legend />
                            <Bar dataKey="revenue" fill="#FBBF24" background={{ fill: gridStrokeColor }}/>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold mb-4 text-brand-light-text dark:text-white">{t('dashboard.subscriptionBreakdown')}</h2>
                    <ResponsiveContainer width="100%" height={350}>
                        <PieChart>
                            <Pie
                                data={subscriptionBreakdownData}
                                cx="50%"
                                cy="50%"
                                innerRadius={70}
                                outerRadius={100}
                                fill="#8884d8"
                                paddingAngle={5}
                                dataKey="value"
                            >
                                {subscriptionBreakdownData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }}/>
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                
                <ModerationSnapshot setCurrentView={setCurrentView} />
            </div>
        </div>
    );
};

const KPICard: React.FC<{title: string; value: string; change: string; icon: React.ReactNode}> = ({ title, value, change, icon }) => (
    <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg flex items-center space-x-4 border border-slate-200 dark:border-slate-700 hover:border-brand-accent transition-all duration-300">
        <div className="bg-slate-100 dark:bg-slate-900 p-3 rounded-full">
            {icon}
        </div>
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-brand-light-text dark:text-white">{value}</p>
            {change && <p className={`text-sm ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{change}</p>}
        </div>
    </div>
);

const ModerationSnapshot: React.FC<{ setCurrentView: (view: ViewType) => void }> = ({ setCurrentView }) => {
    const { t } = useTranslation();
    return (
        <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col h-full">
            <h2 className="text-xl font-bold mb-4 text-brand-light-text dark:text-white">{t('dashboard.moderation.title')}</h2>
            <div className="space-y-4 flex-grow">
                <div className="flex justify-between items-baseline">
                    <span className="text-slate-500 dark:text-slate-400">{t('dashboard.moderation.pending')}</span>
                    <span className="text-2xl font-bold text-brand-light-text dark:text-white">12</span>
                </div>
                <div className="flex justify-between items-baseline">
                    <span className="text-slate-500 dark:text-slate-400">{t('dashboard.moderation.avgWait')}</span>
                    <span className="text-2xl font-bold text-brand-light-text dark:text-white">4h 15m</span>
                </div>
                <div className="flex justify-between items-baseline">
                    <span className="text-slate-500 dark:text-slate-400">{t('dashboard.moderation.resolved')}</span>
                    <span className="text-xl font-bold text-brand-light-text dark:text-white">
                        <span className="text-green-400">32 👍</span> / <span className="text-red-400">3 👎</span>
                    </span>
                </div>
            </div>
            <button 
                onClick={() => setCurrentView('content')}
                className="mt-6 w-full bg-slate-200 dark:bg-slate-700 hover:bg-brand-accent hover:text-brand-light-text dark:hover:text-brand-dark-bg text-slate-800 dark:text-white font-bold py-3 rounded-lg transition-colors text-sm">
                {t('dashboard.moderation.button')}
            </button>
        </div>
    );
}

export default Dashboard;