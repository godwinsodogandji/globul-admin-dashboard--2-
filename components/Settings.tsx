
import React, { useState } from 'react';
import { UserRole } from '../types';
import { useTranslation } from '../contexts/LanguageContext';

// State interface for all settings
interface PlatformSettings {
    // General
    platformName: string;
    adminEmail: string;
    maintenanceMode: boolean;
    // User & Creator
    creatorValidation: boolean;
    defaultRole: UserRole;
    autoSuspendPosts: number;
    autoSuspendDays: number;
    // Monetization
    defaultCurrency: 'FCFA' | 'USD' | 'EUR';
    paymentApiKey: string;
    taxRate: number;
    // Content
    forbiddenKeywords: string;
    autoApproveTrusted: boolean;
    maxPostSize: number;
}

// Initial state with some mock data
const initialSettings: PlatformSettings = {
    platformName: 'Globul',
    adminEmail: 'admin@globul.com',
    maintenanceMode: false,
    creatorValidation: true,
    defaultRole: UserRole.USER,
    autoSuspendPosts: 5,
    autoSuspendDays: 30,
    defaultCurrency: 'FCFA',
    paymentApiKey: 'pk_test_************************',
    taxRate: 18.0,
    forbiddenKeywords: 'spam, promo, unrelated',
    autoApproveTrusted: false,
    maxPostSize: 5000,
};

// Main component
const Settings: React.FC = () => {
    const { t } = useTranslation();
    const [settings, setSettings] = useState<PlatformSettings>(initialSettings);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        const isCheckbox = type === 'checkbox';
        // @ts-ignore
        const isNumber = type === 'number';
        
        setSettings(prev => ({ 
            ...prev, 
            [name]: isCheckbox 
                // @ts-ignore
                ? e.target.checked 
                : isNumber ? parseFloat(value) : value 
        }));
    };

    const handleToggle = (name: keyof PlatformSettings, value: boolean) => {
        setSettings(prev => ({ ...prev, [name]: value }));
    };

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* General Settings */}
                <SettingsCard title={t('settings.general.title')} description={t('settings.general.description')}>
                    <SettingsInput label={t('settings.general.platformName')} id="platformName" name="platformName" value={settings.platformName} onChange={handleChange} />
                    <SettingsInput label={t('settings.general.adminEmail')} id="adminEmail" name="adminEmail" type="email" value={settings.adminEmail} onChange={handleChange} />
                    <div className="flex items-center justify-between">
                        <div>
                           <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{t('settings.general.maintenanceMode')}</p>
                           <p className="text-xs text-slate-500 dark:text-slate-400">{t('settings.general.maintenanceModeDesc')}</p>
                        </div>
                        <ToggleSwitch enabled={settings.maintenanceMode} onChange={(val) => handleToggle('maintenanceMode', val)} />
                    </div>
                </SettingsCard>

                {/* User & Creator Management */}
                <SettingsCard title={t('settings.users.title')} description={t('settings.users.description')}>
                    <div className="flex items-center justify-between">
                        <div>
                           <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{t('settings.users.creatorValidation')}</p>
                           <p className="text-xs text-slate-500 dark:text-slate-400">{t('settings.users.creatorValidationDesc')}</p>
                        </div>
                        <ToggleSwitch enabled={settings.creatorValidation} onChange={(val) => handleToggle('creatorValidation', val)} />
                    </div>
                    <div>
                        <label htmlFor="defaultRole" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('settings.users.defaultRole')}</label>
                        <select id="defaultRole" name="defaultRole" value={settings.defaultRole} onChange={handleChange} className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent">
                            <option value={UserRole.USER}>{t('roles.user')}</option>
                            <option value={UserRole.CREATOR}>{t('roles.creator')}</option>
                        </select>
                    </div>
                    <div>
                        <p className="text-sm font-medium text-slate-600 dark:text-slate-300 mb-2">{t('settings.users.autoSuspendRule')}</p>
                        <div className="flex items-center gap-2 flex-wrap">
                           <span className="text-slate-500 dark:text-slate-400">{t('settings.users.suspendAfter')}</span>
                           <input type="number" name="autoSuspendPosts" value={settings.autoSuspendPosts} onChange={handleChange} className="w-16 bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 text-center focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                           <span className="text-slate-500 dark:text-slate-400">{t('settings.users.rejectedPostsIn')}</span>
                           <input type="number" name="autoSuspendDays" value={settings.autoSuspendDays} onChange={handleChange} className="w-16 bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 text-center focus:outline-none focus:ring-2 focus:ring-brand-accent" />
                           <span className="text-slate-500 dark:text-slate-400">{t('settings.users.days')}</span>
                        </div>
                    </div>
                </SettingsCard>

                {/* Monetization */}
                <SettingsCard title={t('settings.monetization.title')} description={t('settings.monetization.description')}>
                    <div>
                        <label htmlFor="defaultCurrency" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('settings.monetization.defaultCurrency')}</label>
                         <select id="defaultCurrency" name="defaultCurrency" value={settings.defaultCurrency} onChange={handleChange} className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent">
                            <option value="FCFA">FCFA</option>
                            <option value="USD">USD</option>
                            <option value="EUR">EUR</option>
                        </select>
                    </div>
                    <SettingsInput label={t('settings.monetization.paymentApiKey')} id="paymentApiKey" name="paymentApiKey" value={settings.paymentApiKey} onChange={handleChange} disabled={true} />
                    <SettingsInput label={t('settings.monetization.taxRate')} id="taxRate" name="taxRate" type="number" value={settings.taxRate} onChange={handleChange} addon="%" />
                </SettingsCard>

                 {/* Content Moderation */}
                 <SettingsCard title={t('settings.content.title')} description={t('settings.content.description')}>
                    <div>
                        <label htmlFor="forbiddenKeywords" className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{t('settings.content.forbiddenKeywords')}</label>
                        <textarea id="forbiddenKeywords" name="forbiddenKeywords" value={settings.forbiddenKeywords} onChange={handleChange} rows={3} className="w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent" placeholder={t('settings.content.forbiddenKeywordsPlaceholder')}></textarea>
                    </div>
                     <SettingsInput label={t('settings.content.maxPostSize')} id="maxPostSize" name="maxPostSize" type="number" value={settings.maxPostSize} onChange={handleChange} />
                    <div className="flex items-center justify-between">
                        <div>
                           <p className="text-sm font-medium text-slate-600 dark:text-slate-300">{t('settings.content.autoApprove')}</p>
                           <p className="text-xs text-slate-500 dark:text-slate-400">{t('settings.content.autoApproveDesc')}</p>
                        </div>
                        <ToggleSwitch enabled={settings.autoApproveTrusted} onChange={(val) => handleToggle('autoApproveTrusted', val)} />
                    </div>
                </SettingsCard>

            </div>
        </div>
    );
};

// Reusable components
const SettingsCard: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => {
    const { t } = useTranslation();
    return (
        <div className="bg-brand-light-card dark:bg-brand-dark-card p-6 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold text-brand-light-text dark:text-white">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-6">{description}</p>
            <div className="space-y-4">{children}</div>
            <div className="pt-4 mt-4 border-t border-slate-200 dark:border-slate-700 text-right">
                <button className="bg-brand-accent hover:bg-brand-accent-hover text-brand-light-text font-bold py-2 px-4 rounded-lg transition-colors">
                    {t('settings.saveButton')}
                </button>
            </div>
        </div>
    );
}

const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => (
    <button
        type="button"
        className={`${
            enabled ? 'bg-brand-accent' : 'bg-slate-400 dark:bg-slate-600'
        } relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-light-card dark:focus:ring-offset-brand-dark-card focus:ring-brand-accent`}
        onClick={() => onChange(!enabled)}
        aria-pressed={enabled}
    >
        <span
            className={`${
                enabled ? 'translate-x-6' : 'translate-x-1'
            } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`}
        />
    </button>
);

const SettingsInput: React.FC<{ label: string; id: string; type?: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; placeholder?: string; addon?: string; disabled?: boolean }> = 
({ label, id, type = 'text', value, onChange, placeholder, addon, disabled = false }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-slate-600 dark:text-slate-300 mb-1">{label}</label>
        <div className="relative">
            <input 
                type={type} 
                id={id} 
                name={id}
                value={value} 
                onChange={onChange} 
                placeholder={placeholder}
                disabled={disabled}
                className={`w-full bg-slate-100 dark:bg-slate-700 text-brand-light-text dark:text-white rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-accent ${addon ? 'pr-10' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
            />
            {addon && <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-slate-500 dark:text-slate-400">{addon}</span>}
        </div>
    </div>
);

export default Settings;