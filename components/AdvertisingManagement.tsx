
import React, { useState } from 'react';
import type { AdCampaign } from '../types';
import { PencilIcon, TrashIcon, XIcon } from './icons';
import { useTranslation } from '../contexts/LanguageContext';

const mockCampaigns: AdCampaign[] = [
    { id: 'ad1', sponsor: 'Luxe Watches Co.', status: 'Active', startDate: '2023-09-01', endDate: '2023-09-30', budget: 500000, performance: '1.2M impressions, 2.5% CTR' },
    { id: 'ad2', sponsor: 'Prestige Fragrances', status: 'Active', startDate: '2023-08-15', endDate: '2023-09-15', budget: 750000, performance: '2.1M impressions, 1.8% CTR' },
    { id: 'ad3', sponsor: 'Velocity Sportswear', status: 'Ended', startDate: '2023-07-01', endDate: '2023-07-31', budget: 300000, performance: '800K impressions, 3.1% CTR' },
    { id: 'ad4', sponsor: 'Gourmet Foods Inc.', status: 'Paused', startDate: '2023-09-10', endDate: '2023-10-10', budget: 450000, performance: '150K impressions, 1.5% CTR' },
];

const StatusBadge: React.FC<{ status: 'Active' | 'Paused' | 'Ended' }> = ({ status }) => {
    const { t } = useTranslation();
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses = {
        'Active': "bg-green-500/20 text-green-300",
        'Paused': "bg-yellow-500/20 text-yellow-300",
        'Ended': "bg-slate-500/20 text-slate-300",
    };
    const statusTranslations = {
        'Active': t('advertising.status.active'),
        'Paused': t('advertising.status.paused'),
        'Ended': t('advertising.status.ended'),
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{statusTranslations[status]}</span>;
};

const AdvertisingManagement: React.FC = () => {
    const { t } = useTranslation();
    const [campaigns, setCampaigns] = useState<AdCampaign[]>(mockCampaigns);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleDelete = (campaignId: string) => {
        if (window.confirm(t('advertising.deleteConfirm'))) {
            setCampaigns(prevCampaigns => prevCampaigns.filter(c => c.id !== campaignId));
        }
    };

    const handleAddCampaign = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);
        const newCampaign: AdCampaign = {
            id: `ad${Date.now()}`,
            sponsor: formData.get('sponsor') as string,
            status: 'Active',
            startDate: formData.get('startDate') as string,
            endDate: formData.get('endDate') as string,
            budget: Number(formData.get('budget')),
            performance: '0 impressions, 0% CTR',
        };
        setCampaigns(prev => [newCampaign, ...prev]);
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-brand-light-text dark:text-white">{t('advertising.title')}</h2>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="bg-brand-accent hover:bg-brand-accent-hover text-brand-light-text font-bold py-2 px-4 rounded-lg transition-colors"
                >
                    {t('advertising.newCampaignButton')}
                </button>
            </div>

            <div className="bg-brand-light-card dark:bg-brand-dark-card p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-300">
                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-900/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('advertising.table.sponsor')}</th>
                            <th scope="col" className="px-6 py-3">{t('advertising.table.status')}</th>
                            <th scope="col" className="px-6 py-3">{t('advertising.table.timeline')}</th>
                            <th scope="col" className="px-6 py-3">{t('advertising.table.budget')}</th>
                            <th scope="col" className="px-6 py-3">{t('advertising.table.performance')}</th>
                            <th scope="col" className="px-6 py-3 text-center">{t('advertising.table.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {campaigns.map(campaign => (
                            <tr key={campaign.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                <td className="px-6 py-4 font-semibold text-brand-light-text dark:text-white">{campaign.sponsor}</td>
                                <td className="px-6 py-4"><StatusBadge status={campaign.status} /></td>
                                <td className="px-6 py-4">{campaign.startDate} to {campaign.endDate}</td>
                                <td className="px-6 py-4">{campaign.budget.toLocaleString()}</td>
                                <td className="px-6 py-4">{campaign.performance}</td>
                                <td className="px-6 py-4 text-center">
                                    <div className="flex items-center justify-center space-x-4">
                                        <button className="text-brand-accent hover:text-amber-300 transition-colors" title={t('advertising.actions.edit')}>
                                            <PencilIcon className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => handleDelete(campaign.id)} className="text-red-500 hover:text-red-400 transition-colors" title={t('advertising.actions.delete')}>
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="bg-brand-light-card dark:bg-brand-dark-card p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-2xl font-serif font-bold text-brand-light-text dark:text-white">{t('advertising.modal.title')}</h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white">
                                <XIcon className="w-6 h-6" />
                            </button>
                        </div>
                        <form onSubmit={handleAddCampaign} className="space-y-4">
                            <div>
                                <label htmlFor="sponsor" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('advertising.modal.sponsorName')}</label>
                                <input type="text" name="sponsor" id="sponsor" required className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="startDate" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('advertising.modal.startDate')}</label>
                                    <input type="date" name="startDate" id="startDate" required className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                                </div>
                                <div>
                                    <label htmlFor="endDate" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('advertising.modal.endDate')}</label>
                                    <input type="date" name="endDate" id="endDate" required className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="budget" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('advertising.modal.budget')}</label>
                                <input type="number" name="budget" id="budget" required className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                            </div>
                            <div className="flex justify-end gap-4 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="py-2 px-4 bg-slate-500 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors">{t('common.cancel')}</button>
                                <button type="submit" className="py-2 px-4 bg-brand-accent hover:bg-brand-accent-hover rounded-lg text-brand-light-text font-bold transition-colors">{t('advertising.modal.createButton')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdvertisingManagement;