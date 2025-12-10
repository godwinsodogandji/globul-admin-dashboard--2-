
import React, { useState, useMemo } from 'react';
import type { User } from '../types';
import { UserRole, AccountStatus } from '../types';
import { StarIcon } from './icons';
import { useTranslation } from '../contexts/LanguageContext';

const mockCreators: User[] = [
    { id: 'c1', name: 'Alice Wonder', email: 'alice.w@creator.com', avatar: 'https://picsum.photos/seed/c1/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-02-20', publications: 25, revenue: 1200 },
    { id: 'c2', name: 'Charles Xavier', email: 'charles.x@creator.com', avatar: 'https://picsum.photos/seed/c2/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-04-05', publications: 10, revenue: 800 },
    { id: 'c3', name: 'Ethan Hunt', email: 'ethan.h@creator.com', avatar: 'https://picsum.photos/seed/c3/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-06-18', publications: 50, revenue: 3500 },
    { id: 'c4', name: 'Bruce Wayne', email: 'bruce.w@creator.com', avatar: 'https://picsum.photos/seed/c4/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-01-10', publications: 120, revenue: 12500 },
    { id: 'c5', name: 'Peter Parker', email: 'peter.p@creator.com', avatar: 'https://picsum.photos/seed/c5/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-08-01', publications: 5, revenue: 300 },
];

const FeaturingManagement: React.FC = () => {
    const { t } = useTranslation();
    const [allCreators] = useState<User[]>(mockCreators);
    const [featuredIds, setFeaturedIds] = useState<string[]>(['c3', 'c4']);

    const featuredCreators = useMemo(() => allCreators.filter(c => featuredIds.includes(c.id)), [allCreators, featuredIds]);
    const availableCreators = useMemo(() => allCreators.filter(c => !featuredIds.includes(c.id)), [allCreators, featuredIds]);

    const handleFeature = (creatorId: string) => {
        setFeaturedIds(prev => [...prev, creatorId]);
    };

    const handleUnfeature = (creatorId: string) => {
        setFeaturedIds(prev => prev.filter(id => id !== creatorId));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Featured Creators Section */}
            <div className="lg:col-span-1 bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                <h2 className="text-2xl font-bold text-brand-light-text dark:text-white mb-4">{t('featuring.featuredTitle')}</h2>
                <div className="space-y-4">
                    {featuredCreators.length > 0 ? featuredCreators.map(creator => (
                        <div key={creator.id} className="flex items-center justify-between bg-slate-100 dark:bg-slate-900/50 p-3 rounded-lg">
                            <div className="flex items-center">
                                <img src={creator.avatar} alt={creator.name} className="w-10 h-10 rounded-full" />
                                <span className="ml-3 font-semibold text-brand-light-text dark:text-white">{creator.name}</span>
                            </div>
                            <button onClick={() => handleUnfeature(creator.id)} className="text-red-500 hover:text-red-400" title={t('featuring.unfeature')}>
                                <StarIcon className="w-6 h-6 fill-current text-brand-accent"/>
                            </button>
                        </div>
                    )) : (
                        <p className="text-slate-500 dark:text-slate-400 text-center py-8">{t('featuring.noFeatured')}</p>
                    )}
                </div>
            </div>

            {/* Available Creators Section */}
            <div className="lg:col-span-2 bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
                 <h2 className="text-2xl font-bold text-brand-light-text dark:text-white mb-4">{t('featuring.availableTitle')}</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-300">
                        <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-900/50">
                            <tr>
                                <th scope="col" className="px-6 py-3">{t('featuring.table.creator')}</th>
                                <th scope="col" className="px-6 py-3">{t('featuring.table.publications')}</th>
                                <th scope="col" className="px-6 py-3">{t('featuring.table.revenue')}</th>
                                <th scope="col" className="px-6 py-3 text-center">{t('featuring.table.action')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {availableCreators.map(creator => (
                                <tr key={creator.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                    <td className="px-6 py-4 flex items-center">
                                        <img src={creator.avatar} alt={creator.name} className="w-10 h-10 rounded-full" />
                                        <div className="pl-3">
                                            <div className="font-semibold text-brand-light-text dark:text-white">{creator.name}</div>
                                            <div className="text-xs text-slate-500 dark:text-slate-400">{creator.email}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">{creator.publications}</td>
                                    <td className="px-6 py-4">{creator.revenue?.toLocaleString()} FCFA</td>
                                    <td className="px-6 py-4 text-center">
                                        <button onClick={() => handleFeature(creator.id)} className="text-slate-400 hover:text-brand-accent transition-colors" title={t('featuring.feature')}>
                                            <StarIcon className="w-6 h-6" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FeaturingManagement;