
import React, { useState, useMemo } from 'react';
import type { User } from '../types';
import { UserRole, AccountStatus } from '../types';
import { CheckCircleIcon, PauseCircleIcon, PlayCircleIcon, TrashIcon } from './icons';
import { useTranslation } from '../contexts/LanguageContext';

const mockUsers: User[] = [
    { id: 'u1', name: 'John Doe', email: 'john.d@example.com', avatar: 'https://picsum.photos/seed/u1/40/40', role: UserRole.USER, status: AccountStatus.ACTIVE, joinedDate: '2023-01-15', subscriptions: 5 },
    { id: 'c1', name: 'Alice Wonder', email: 'alice.w@creator.com', avatar: 'https://picsum.photos/seed/c1/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-02-20', publications: 25, revenue: 1200 },
    { id: 'u2', name: 'Bob Smith', email: 'bob.s@example.com', avatar: 'https://picsum.photos/seed/u2/40/40', role: UserRole.USER, status: AccountStatus.SUSPENDED, joinedDate: '2023-03-10', subscriptions: 2 },
    { id: 'c2', name: 'Charles Xavier', email: 'charles.x@creator.com', avatar: 'https://picsum.photos/seed/c2/40/40', role: UserRole.CREATOR, status: AccountStatus.PENDING, joinedDate: '2023-04-05', publications: 0, revenue: 0 },
    { id: 'u3', name: 'Diana Prince', email: 'diana.p@example.com', avatar: 'https://picsum.photos/seed/u3/40/40', role: UserRole.USER, status: AccountStatus.ACTIVE, joinedDate: '2023-05-22', subscriptions: 10 },
    { id: 'c3', name: 'Ethan Hunt', email: 'ethan.h@creator.com', avatar: 'https://picsum.photos/seed/c3/40/40', role: UserRole.CREATOR, status: AccountStatus.ACTIVE, joinedDate: '2023-06-18', publications: 50, revenue: 3500 },
    { id: 'u4', name: 'Frank Castle', email: 'frank.c@example.com', avatar: 'https://picsum.photos/seed/u4/40/40', role: UserRole.USER, status: AccountStatus.ACTIVE, joinedDate: '2023-07-01', subscriptions: 1 },
];

const StatusBadge: React.FC<{ status: AccountStatus }> = ({ status }) => {
    const { t } = useTranslation();
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses = {
        [AccountStatus.ACTIVE]: "bg-green-500/20 text-green-400 dark:text-green-300",
        [AccountStatus.PENDING]: "bg-yellow-500/20 text-yellow-400 dark:text-yellow-300",
        [AccountStatus.SUSPENDED]: "bg-red-500/20 text-red-400 dark:text-red-300",
    };
    const statusTranslations = {
        [AccountStatus.ACTIVE]: t('status.active'),
        [AccountStatus.PENDING]: t('status.pending'),
        [AccountStatus.SUSPENDED]: t('status.suspended'),
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{statusTranslations[status]}</span>;
};

const UserManagement: React.FC = () => {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<AccountStatus | 'all'>('all');
    const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');

    const filteredUsers = useMemo(() => {
        return mockUsers.filter(user => {
            const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
            const matchesRole = roleFilter === 'all' || user.role === roleFilter;
            return matchesSearch && matchesStatus && matchesRole;
        });
    }, [searchTerm, statusFilter, roleFilter]);
    
    const handleAction = (action: string, userId: string) => {
        console.log(`${action} user with ID: ${userId}`);
        // In a real app, you would dispatch an action here
    };

    return (
        <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <input
                    type="text"
                    placeholder={t('users.searchPlaceholder')}
                    className="w-full md:w-1/3 bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="flex items-center gap-4">
                     <select 
                        className="bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value as UserRole | 'all')}
                    >
                        <option value="all">{t('users.allRoles')}</option>
                        <option value={UserRole.USER}>{t('roles.user')}</option>
                        <option value={UserRole.CREATOR}>{t('roles.creator')}</option>
                    </select>
                    <select 
                        className="bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-brand-accent"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as AccountStatus | 'all')}
                    >
                        <option value="all">{t('users.allStatuses')}</option>
                        <option value={AccountStatus.ACTIVE}>{t('status.active')}</option>
                        <option value={AccountStatus.PENDING}>{t('status.pending')}</option>
                        <option value={AccountStatus.SUSPENDED}>{t('status.suspended')}</option>
                    </select>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-300">
                    <thead className="text-xs text-slate-500 dark:text-slate-400 uppercase bg-slate-100 dark:bg-slate-900/50">
                        <tr>
                            <th scope="col" className="px-6 py-3">{t('users.table.user')}</th>
                            <th scope="col" className="px-6 py-3">{t('users.table.role')}</th>
                            <th scope="col" className="px-6 py-3">{t('users.table.status')}</th>
                            <th scope="col" className="px-6 py-3">{t('users.table.joined')}</th>
                            <th scope="col" className="px-6 py-3 text-center">{t('users.table.actions')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers.map(user => (
                            <tr key={user.id} className="bg-brand-light-card dark:bg-brand-dark-card border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50">
                                <td className="px-6 py-4 flex items-center">
                                    <img className="w-10 h-10 rounded-full" src={user.avatar} alt={user.name} />
                                    <div className="pl-3">
                                        <div className="text-base font-semibold text-brand-light-text dark:text-white">{user.name}</div>
                                        <div className="font-normal text-slate-500 dark:text-slate-400">{user.email}</div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">{t(`roles.${user.role.toLowerCase()}`)}</td>
                                <td className="px-6 py-4"><StatusBadge status={user.status} /></td>
                                <td className="px-6 py-4">{user.joinedDate}</td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-center space-x-3">
                                        {user.status === AccountStatus.PENDING && (
                                            <button onClick={() => handleAction('Validate', user.id)} className="text-green-500 hover:text-green-400 transition-colors" title={t('users.actions.validate')}>
                                                <CheckCircleIcon className="w-5 h-5" />
                                            </button>
                                        )}
                                        {user.status !== AccountStatus.SUSPENDED ? (
                                             <button onClick={() => handleAction('Suspend', user.id)} className="text-yellow-500 hover:text-yellow-400 transition-colors" title={t('users.actions.suspend')}>
                                                 <PauseCircleIcon className="w-5 h-5" />
                                             </button>
                                         ) : (
                                             <button onClick={() => handleAction('Unsuspend', user.id)} className="text-green-500 hover:text-green-400 transition-colors" title={t('users.actions.unsuspend')}>
                                                 <PlayCircleIcon className="w-5 h-5" />
                                             </button>
                                         )}
                                        <button onClick={() => handleAction('Delete', user.id)} className="text-red-600 hover:text-red-500 transition-colors" title={t('users.actions.delete')}>
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;