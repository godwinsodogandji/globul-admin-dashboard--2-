
import React, { useState } from 'react';
import type { SubscriptionPlan, Transaction } from '../types';
import { DollarSignIcon, UsersIcon, BarChartIcon, TrashIcon, XIcon } from './icons';
import { useTranslation } from '../contexts/LanguageContext';

const mockTransactions: Transaction[] = [
    { id: 't1', user: { name: 'John Doe', avatar: 'https://picsum.photos/seed/u1/40/40' }, plan: 'Premium', amount: 3270, date: '2023-09-12', status: 'Completed' },
    { id: 't2', user: { name: 'Diana Prince', avatar: 'https://picsum.photos/seed/u3/40/40' }, plan: 'Standard', amount: 650, date: '2023-09-12', status: 'Completed' },
    { id: 't3', user: { name: 'Bob Smith', avatar: 'https://picsum.photos/seed/u2/40/40' }, plan: 'Standard', amount: 650, date: '2023-09-11', status: 'Failed' },
    { id: 't4', user: { name: 'Frank Castle', avatar: 'https://picsum.photos/seed/u4/40/40' }, plan: 'VIP', amount: 6550, date: '2023-09-10', status: 'Completed' },
];

const SubscriptionManagement: React.FC = () => {
    const { t } = useTranslation();

    const mockPlansData: SubscriptionPlan[] = [
        { id: 'plan1', name: t('plans.standard'), price: 650, currency: 'FCFA', features: [t('subscriptions.features.standard1')] },
        { id: 'plan2', name: t('plans.premium'), price: 3270, currency: 'FCFA', features: [t('subscriptions.features.premium1'), t('subscriptions.features.premium2')] },
        { id: 'plan3', name: t('plans.vip'), price: 6550, currency: 'FCFA', features: [t('subscriptions.features.vip1'), t('subscriptions.features.vip2'), t('subscriptions.features.vip3')] },
    ];
    
    const kpiData = [
        { title: t('subscriptions.kpi.totalRevenue'), value: '2,540,300 FCFA', icon: <DollarSignIcon className="h-8 w-8 text-green-400"/> },
        { title: t('subscriptions.kpi.activeSubs'), value: '850', icon: <UsersIcon className="h-8 w-8 text-cyan-400"/> },
        { title: t('subscriptions.kpi.mrr'), value: '435,000 FCFA', icon: <BarChartIcon className="h-8 w-8 text-brand-accent"/> },
    ];

    const [plans, setPlans] = useState<SubscriptionPlan[]>(mockPlansData);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<SubscriptionPlan | null>(null);

    const handleEditClick = (plan: SubscriptionPlan) => {
        setEditingPlan(plan);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingPlan(null);
    };

    const handleSavePlan = (updatedPlan: SubscriptionPlan) => {
        setPlans(plans.map(p => p.id === updatedPlan.id ? updatedPlan : p));
        handleCloseModal();
    };


    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {kpiData.map(item => <KPICard key={item.title} {...item} />)}
            </div>
            
            <div>
                <h2 className="text-2xl font-bold text-brand-light-text dark:text-white mb-4">{t('subscriptions.plansTitle')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {plans.map(plan => (
                        <div key={plan.id} className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col">
                            <h3 className="text-xl font-serif font-bold text-brand-accent">{plan.name}</h3>
                            <p className="text-3xl font-bold text-brand-light-text dark:text-white my-4">{plan.price.toLocaleString()} <span className="text-lg font-normal text-slate-500 dark:text-slate-400">{plan.currency}/month</span></p>
                            <ul className="space-y-2 text-slate-600 dark:text-slate-300 mb-6 flex-grow">
                                {plan.features.map(feature => <li key={feature} className="flex items-center"><span className="text-green-400 mr-2">✔</span>{feature}</li>)}
                            </ul>
                            <button onClick={() => handleEditClick(plan)} className="mt-auto w-full bg-slate-200 dark:bg-slate-700 hover:bg-brand-accent hover:text-brand-light-text dark:hover:text-brand-dark-bg text-slate-800 dark:text-white font-bold py-2 px-4 rounded-lg transition-colors">
                                {t('subscriptions.editPlanButton')}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-brand-light-text dark:text-white mb-4">{t('subscriptions.transactionsTitle')}</h2>
                <div className="bg-brand-light-card dark:bg-brand-dark-card p-4 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-300">
                        <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-900/50">
                            <tr>
                                <th scope="col" className="px-6 py-3">{t('users.table.user')}</th>
                                <th scope="col" className="px-6 py-3">{t('subscriptions.table.plan')}</th>
                                <th scope="col" className="px-6 py-3">{t('subscriptions.table.amount')}</th>
                                <th scope="col" className="px-6 py-3">{t('subscriptions.table.date')}</th>
                                <th scope="col" className="px-6 py-3">{t('users.table.status')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockTransactions.map(tx => {
                                const planCurrency = plans.find(p => p.name === tx.plan)?.currency || 'FCFA';
                                return (
                                <tr key={tx.id} className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                    <td className="px-6 py-4 flex items-center">
                                        <img className="w-8 h-8 rounded-full" src={tx.user.avatar} alt={tx.user.name} />
                                        <span className="pl-3 font-medium text-brand-light-text dark:text-white">{tx.user.name}</span>
                                    </td>
                                    <td className="px-6 py-4">{t(`plans.${tx.plan.toLowerCase()}`)}</td>
                                    <td className="px-6 py-4">{tx.amount.toLocaleString()} {planCurrency}</td>
                                    <td className="px-6 py-4">{tx.date}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                                            tx.status === 'Completed' ? 'bg-green-500/20 text-green-300' :
                                            tx.status === 'Failed' ? 'bg-red-500/20 text-red-300' :
                                            'bg-yellow-500/20 text-yellow-300'
                                        }`}>{t(`subscriptions.txStatus.${tx.status.toLowerCase()}`)}</span>
                                    </td>
                                </tr>
                            )})}
                        </tbody>
                    </table>
                </div>
            </div>
            {isModalOpen && editingPlan && (
                <EditPlanModal plan={editingPlan} onClose={handleCloseModal} onSave={handleSavePlan} />
            )}
        </div>
    );
};

const KPICard: React.FC<{title: string; value: string; icon: React.ReactNode}> = ({ title, value, icon }) => (
    <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg flex items-center space-x-4 border border-slate-200 dark:border-slate-700">
        <div className="bg-slate-100 dark:bg-slate-900 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm">{title}</p>
            <p className="text-2xl font-bold text-brand-light-text dark:text-white">{value}</p>
        </div>
    </div>
);

const EditPlanModal: React.FC<{
    plan: SubscriptionPlan;
    onClose: () => void;
    onSave: (updatedPlan: SubscriptionPlan) => void;
}> = ({ plan, onClose, onSave }) => {
    const { t } = useTranslation();
    const [name, setName] = useState(plan.name);
    const [price, setPrice] = useState(plan.price);
    const [features, setFeatures] = useState([...plan.features]);

    const handleFeatureChange = (index: number, value: string) => {
        const newFeatures = [...features];
        newFeatures[index] = value;
        setFeatures(newFeatures);
    };

    const addFeature = () => {
        setFeatures([...features, '']);
    };

    const removeFeature = (index: number) => {
        setFeatures(features.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        onSave({ ...plan, name, price, features });
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 transition-opacity duration-300" aria-modal="true" role="dialog">
            <div className="bg-brand-light-card dark:bg-brand-dark-card p-8 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-lg">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-serif font-bold text-brand-light-text dark:text-white">{t('subscriptions.modal.title')}: <span className="text-brand-accent">{plan.name}</span></h3>
                    <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white" aria-label={t('subscriptions.modal.close')}>
                        <XIcon className="w-6 h-6" />
                    </button>
                </div>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="planName" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('subscriptions.modal.planName')}</label>
                        <input type="text" id="planName" value={name} onChange={e => setName(e.target.value)} className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div>
                        <label htmlFor="planPrice" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('subscriptions.modal.price')}</label>
                        <input type="number" id="planPrice" value={price} onChange={e => setPrice(Number(e.target.value))} className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('subscriptions.modal.features')}</label>
                        <div className="space-y-2">
                            {features.map((feature, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <input type="text" value={feature} onChange={e => handleFeatureChange(index, e.target.value)} className="flex-grow bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" aria-label={`Feature ${index + 1}`} />
                                    <button onClick={() => removeFeature(index)} className="text-red-500 hover:text-red-400 p-1 rounded-full bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-600" aria-label={`Remove feature ${index + 1}`}>
                                        <TrashIcon className="w-5 h-5" />
                                    </button>
                                </div>
                            ))}
                        </div>
                        <button onClick={addFeature} className="mt-2 text-sm text-brand-accent hover:text-amber-300 font-semibold">{t('subscriptions.modal.addFeature')}</button>
                    </div>
                </div>
                <div className="flex justify-end gap-4 pt-6 mt-4 border-t border-slate-200 dark:border-slate-700">
                    <button onClick={onClose} className="py-2 px-4 bg-slate-500 hover:bg-slate-600 rounded-lg text-white font-semibold transition-colors">{t('common.cancel')}</button>
                    <button onClick={handleSave} className="py-2 px-4 bg-brand-accent hover:bg-brand-accent-hover rounded-lg text-brand-light-text font-bold transition-colors">{t('common.saveChanges')}</button>
                </div>
            </div>
        </div>
    );
};

export default SubscriptionManagement;