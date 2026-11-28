import { useEffect, useMemo, useState } from 'react';
import { Bell, Calendar, ChevronRight, Newspaper, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { apiFetch } from '../../lib/authFetch';
import type { AppNotification } from '../../types/domain';

const CATEGORIES = ['All', 'General', 'Admission', 'Exam', 'Guideline'] as const;
type CategoryFilter = (typeof CATEGORIES)[number];

const CATEGORY_LABELS_BN: Record<CategoryFilter, string> = {
  All: 'সকল বিজ্ঞপ্তি',
  General: 'সাধারণ',
  Admission: 'ভর্তি',
  Exam: 'পরীক্ষা',
  Guideline: 'নির্দেশিকা',
};

const CATEGORY_COLOR: Record<string, string> = {
  General: 'bg-[#475569]/10 text-[#475569] dark:bg-[#94A3B8]/10 dark:text-[#94A3B8]',
  Admission: 'bg-[#00796B]/10 text-[#00796B] dark:bg-[#26A69A]/10 dark:text-[#26A69A]',
  Exam: 'bg-[#F57C00]/10 text-[#E65100] dark:bg-[#FFA726]/10 dark:text-[#FFA726]',
  Guideline: 'bg-[#1565C0]/10 text-[#1565C0] dark:bg-[#42A5F5]/10 dark:text-[#42A5F5]',
};

export function NotificationsSection() {
  const { lang } = useLanguage();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [readingNotification, setReadingNotification] = useState<AppNotification | null>(null);

  useEffect(() => {
    let isMounted = true;
    apiFetch('/api/notifications')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data.notifications)) {
            setNotifications(data.notifications);
          }
        }
      })
      .catch((err) => {
        console.error('Failed to load notifications:', err);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return notifications;
    return notifications.filter((n) => n.category.toLowerCase() === selectedCategory.toLowerCase());
  }, [notifications, selectedCategory]);

  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white dark:border-[#222222] dark:bg-[#121212] overflow-hidden">
      {/* Header */}
      <div className="flex flex-col gap-3 border-b border-[#E2E8F0] px-6 py-5 dark:border-[#222222] sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#00796B] dark:text-[#26A69A]">
            <Bell className="h-4 w-4" aria-hidden="true" />
            <span>
              {lang === 'bn' ? 'অফিসিয়াল নিউজ ও নোটিশ বুলেটিন' : 'Official News & Notice Bulletin'}
            </span>
          </div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] dark:text-[#F8FAFC]">
            {lang === 'bn' ? 'নোটিফিকেশন ও সাম্প্রতিক বিজ্ঞপ্তি' : 'Latest Notifications & Announcements'}
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] p-1 dark:bg-[#0A0A0A] dark:border-[#222222] shrink-0">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? notifications.length
                : notifications.filter((n) => n.category.toLowerCase() === cat.toLowerCase()).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold tabular-nums whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#00796B] text-white shadow-xs dark:bg-[#26A69A] dark:text-[#050505]'
                    : 'text-[#475569] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {lang === 'bn' ? CATEGORY_LABELS_BN[cat] : cat} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="p-12 text-center text-sm text-[#475569] dark:text-[#94A3B8]">
          <div className="inline-block h-6 w-6 animate-spin rounded-full border-2 border-[#00796B] border-t-transparent dark:border-[#26A69A]" />
          <p className="mt-3">
            {lang === 'bn' ? 'বিজ্ঞপ্তি লোড হচ্ছে...' : 'Loading notifications...'}
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center text-sm text-[#475569] dark:text-[#94A3B8] space-y-2">
          <Newspaper className="mx-auto h-8 w-8 text-[#94A3B8] dark:text-[#64748B]" />
          <p>
            {lang === 'bn'
              ? 'এই ক্যাটাগরিতে কোনো বিজ্ঞপ্তি পাওয়া যায়নি।'
              : 'No notifications found in this category right now.'}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
          {filtered.map((item) => {
            const catBadge = CATEGORY_COLOR[item.category] || CATEGORY_COLOR.General;
            const formattedDate = new Date(item.createdAt).toLocaleDateString(
              lang === 'bn' ? 'bn-BD' : 'en-US',
              { year: 'numeric', month: 'short', day: 'numeric' }
            );

            return (
              <article
                key={item.id}
                onClick={() => setReadingNotification(item)}
                className="group relative flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 transition-all duration-200 hover:border-[#00796B]/50 hover:shadow-md dark:border-[#222222] dark:bg-[#161616] dark:hover:border-[#26A69A]/50 cursor-pointer"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span
                      className={`inline-flex items-center rounded-md px-2 py-0.5 font-bold uppercase tracking-wide text-[10px] ${catBadge}`}
                    >
                      {lang === 'bn'
                        ? CATEGORY_LABELS_BN[item.category as CategoryFilter] || item.category
                        : item.category}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                      <Calendar className="h-3 w-3" />
                      {formattedDate}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-bold text-[#0F172A] group-hover:text-[#00796B] dark:text-[#F8FAFC] dark:group-hover:text-[#26A69A] transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="line-clamp-2 text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#F1F5F9] dark:border-[#222222] flex items-center justify-between text-xs font-semibold text-[#00796B] dark:text-[#26A69A]">
                  <span>{lang === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read Full Notice'}</span>
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Full Detailed Notice Reader Modal */}
      {readingNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in">
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-2xl dark:border-[#222222] dark:bg-[#121212] max-h-[85vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#222222]">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center rounded-md px-2 py-0.5 font-bold uppercase tracking-wide text-[10px] ${
                      CATEGORY_COLOR[readingNotification.category] || CATEGORY_COLOR.General
                    }`}
                  >
                    {lang === 'bn'
                      ? CATEGORY_LABELS_BN[readingNotification.category as CategoryFilter] ||
                        readingNotification.category
                      : readingNotification.category}
                  </span>
                  <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
                    {new Date(readingNotification.createdAt).toLocaleDateString(
                      lang === 'bn' ? 'bn-BD' : 'en-US',
                      { year: 'numeric', month: 'long', day: 'numeric' }
                    )}
                  </span>
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                  {readingNotification.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setReadingNotification(null)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#0F172A] dark:text-[#94A3B8] dark:hover:bg-[#222222] dark:hover:text-[#F8FAFC] transition-colors"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto py-5 space-y-4">
              <div className="rounded-lg bg-[#F8FAFC] p-3.5 border-l-4 border-[#00796B] dark:bg-[#1A1A1A] dark:border-[#26A69A]">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#00796B] dark:text-[#26A69A] mb-1">
                  {lang === 'bn' ? 'সারসংক্ষেপ' : 'Key Summary'}
                </p>
                <p className="text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0] leading-relaxed">
                  {readingNotification.summary}
                </p>
              </div>

              <div className="prose prose-sm dark:prose-invert max-w-none text-[#334155] dark:text-[#CBD5E1] whitespace-pre-line leading-relaxed text-sm">
                {readingNotification.content}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-[#E2E8F0] pt-4 dark:border-[#222222] flex justify-end">
              <button
                type="button"
                onClick={() => setReadingNotification(null)}
                className="rounded-lg bg-[#00796B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#00695C] dark:bg-[#26A69A] dark:text-[#050505] transition-colors"
              >
                {lang === 'bn' ? 'বন্ধ করুন' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
