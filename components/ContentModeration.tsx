
import React, { useState } from 'react';
import type { Post } from '../types';
import { UserRole } from '../types';
import { useTranslation } from '../contexts/LanguageContext';

const mockPosts: Post[] = [
    { id: 'p1', creator: { id: 'c1', name: 'Alice Wonder', avatar: 'https://picsum.photos/seed/c1/40/40' }, title: 'My Thoughts on the New Album', excerpt: 'It was a long journey, but we finally made it. The studio sessions were intense...', publishedDate: '2023-09-10', status: 'Pending' },
    { id: 'p2', creator: { id: 'c3', name: 'Ethan Hunt', avatar: 'https://picsum.photos/seed/c3/40/40' }, title: 'Behind the Scenes of the Last Mission', excerpt: 'People always ask me about the stunts. The truth is, it\'s all about preparation and trust in your team...', publishedDate: '2023-09-11', status: 'Pending' },
    { id: 'p3', creator: { id: 'c1', name: 'Alice Wonder', avatar: 'https://picsum.photos/seed/c1/40/40' }, title: 'A Quiet Sunday Morning', excerpt: 'Sometimes the best days are the ones with no plans. Just a cup of tea and a good book...', publishedDate: '2023-09-12', status: 'Pending' },
];

const PostCard: React.FC<{ post: Post; onAction: (action: 'approve' | 'remove', postId: string) => void }> = ({ post, onAction }) => {
    const { t } = useTranslation();
    return (
        <div className="bg-brand-light-card dark:bg-brand-dark-card p-5 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
            <div>
                <div className="flex items-center mb-3">
                    <img src={post.creator.avatar} alt={post.creator.name} className="w-10 h-10 rounded-full mr-3" />
                    <div>
                        <p className="font-semibold text-brand-light-text dark:text-white">{post.creator.name}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{post.publishedDate}</p>
                    </div>
                </div>
                <h3 className="font-bold text-lg text-brand-accent mb-2">{post.title}</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{post.excerpt}</p>
            </div>
            <div className="flex items-center justify-end mt-4 space-x-2">
                <button onClick={() => onAction('remove', post.id)} className="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">{t('content.remove')}</button>
                <button onClick={() => onAction('approve', post.id)} className="px-4 py-2 text-sm font-medium text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors">{t('content.approve')}</button>
            </div>
        </div>
    );
}


const ContentModeration: React.FC = () => {
    const { t } = useTranslation();
    const [posts, setPosts] = useState(mockPosts);

    const handleAction = (action: 'approve' | 'remove', postId: string) => {
        console.log(`${action} post with ID: ${postId}`);
        setPosts(posts.filter(p => p.id !== postId));
        // In a real app, you would make an API call here.
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-brand-light-text dark:text-white mb-6">{t('content.title')} ({posts.length})</h2>
            {posts.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} onAction={handleAction} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-brand-light-card dark:bg-brand-dark-card rounded-2xl border border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-semibold text-brand-light-text dark:text-white">{t('content.allClear')}</h3>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">{t('content.noPosts')}</p>
                </div>
            )}
        </div>
    );
};

export default ContentModeration;