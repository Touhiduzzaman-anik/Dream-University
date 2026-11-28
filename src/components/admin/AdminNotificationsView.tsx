import { useState } from 'react';
import { Bell, CheckCircle2, Circle, Edit2, PlusCircle, Trash2, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { apiFetch } from '../../lib/authFetch';
import type { AppNotification } from '../../types/domain';

const CATEGORIES = ['General', 'Admission', 'Exam', 'Guideline'] as const;
type Category = (typeof CATEGORIES)[number];

const CATEGORY_LABELS_BN: Record<Category, string> = {
  General: 'সাধারণ',
  Admission: 'ভর্তি',
  Exam: 'পরীক্ষা',
  Guideline: 'নির্দেশিকা',
};

const CATEGORY_COLOR: Record<Category, string> = {
  General: 'bg-[#475569]/10 text-[#475569] dark:bg-[#94A3B8]/10 dark:text-[#94A3B8]',
  Admission: 'bg-[#00796B]/10 text-[#00796B] dark:bg-[#26A69A]/10 dark:text-[#26A69A]',
  Exam: 'bg-[#F57C00]/10 text-[#E65100] dark:bg-[#FFA726]/10 dark:text-[#FFA726]',
  Guideline: 'bg-[#1565C0]/10 text-[#1565C0] dark:bg-[#42A5F5]/10 dark:text-[#42A5F5]',
};

interface Props {
  adminRole: string;
  notifications: AppNotification[];
  onRefresh: () => void;
}

const emptyForm = {
  title: '',
  summary: '',
  content: '',
  category: 'General' as Category,
  isPublished: true,
};

export function AdminNotificationsView({ adminRole, notifications, onRefresh }: Props) {
  const { lang } = useLanguage();
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const isSuperAdmin = adminRole === 'super_admin';

  const handleOpenCreate = () => {
    setEditId(null);
    setForm({ ...emptyForm });
    setError(null);
    setShowForm(true);
  };

  const handleOpenEdit = (n: AppNotification) => {
    setEditId(n.id);
    setForm({
      title: n.title,
      summary: n.summary,
      content: n.content,
      category: (CATEGORIES.includes(n.category as Category) ? n.category : 'General') as Category,
      isPublished: n.isPublished,
    });
    setError(null);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditId(null);
    setError(null);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.summary.trim() || !form.content.trim()) {
      setError(lang === 'bn' ? 'শিরোনাম, সংক্ষিপ্ত বিবরণ এবং বিস্তারিত বিষয়বস্তু আবশ্যক।' : 'Title, summary, and content are required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      const payload = {
        title: form.title.trim(),
        summary: form.summary.trim(),
        content: form.content.trim(),
        category: form.category,
        isPublished: form.isPublished,
      };
      const url = editId
        ? `/api/admin/notifications/${editId}`
        : '/api/admin/notifications';
      const method = editId ? 'PUT' : 'POST';
      const r = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!r.ok) {
        const d = await r.json().catch(() => ({}));
        throw new Error((d as { error?: string }).error ?? 'Failed to save.');
      }
      setShowForm(false);
      setEditId(null);
      onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm(lang === 'bn' ? 'এই নোটিফিকেশনটি স্থায়ীভাবে মুছবেন?' : 'Permanently delete this notification?')) return;
    setDeleting(id);
    try {
      await apiFetch(`/api/admin/notifications/${id}`, { method: 'DELETE' });
      onRefresh();
    } catch {
      /* ignore */
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-[#00796B] dark:text-[#26A69A]" />
          <h2 className="font-display text-xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
            {lang === 'bn' ? 'নোটিফিকেশন ব্যবস্থাপনা' : 'Notifications Management'}
          </h2>
          <span className="ml-1 inline-flex items-center rounded-full bg-[#00796B]/10 px-2.5 py-0.5 text-xs font-semibold text-[#00796B] dark:bg-[#26A69A]/10 dark:text-[#26A69A]">
            {notifications.length}
          </span>
        </div>
        <button
          type="button"
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 rounded-lg bg-[#00796B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00695C] dark:bg-[#26A69A] dark:text-[#050505] transition-colors"
        >
          <PlusCircle className="h-4 w-4" />
          {lang === 'bn' ? 'নতুন নোটিফিকেশন' : 'New Notification'}
        </button>
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 dark:border-[#222222] dark:bg-[#121212] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-sans font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
              {editId
                ? lang === 'bn' ? 'নোটিফিকেশন সম্পাদনা' : 'Edit Notification'
                : lang === 'bn' ? 'নতুন নোটিফিকেশন তৈরি করুন' : 'Create New Notification'}
            </h3>
            <button type="button" onClick={handleCancel} className="text-[#94A3B8] hover:text-[#0F172A] dark:hover:text-[#F8FAFC]">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1">
                {lang === 'bn' ? 'শিরোনাম *' : 'Title *'}
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                placeholder={lang === 'bn' ? 'নোটিফিকেশনের শিরোনাম লিখুন' : 'Enter notification headline'}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] dark:border-[#333333] dark:bg-[#0A0A0A] dark:text-[#F8FAFC] dark:placeholder:text-[#475569] focus:border-[#00796B] dark:focus:border-[#26A69A] outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1">
                {lang === 'bn' ? '২-লাইন সারসংক্ষেপ * (কার্ড প্রিভিউতে দেখাবে)' : '2-Line Summary * (shown on card preview)'}
              </label>
              <textarea
                rows={2}
                value={form.summary}
                onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
                placeholder={lang === 'bn' ? 'সংক্ষিপ্ত বিবরণ (সর্বোচ্চ ২ লাইন)' : 'Short excerpt (max 2 lines)'}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] dark:border-[#333333] dark:bg-[#0A0A0A] dark:text-[#F8FAFC] dark:placeholder:text-[#475569] focus:border-[#00796B] dark:focus:border-[#26A69A] outline-none resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1">
                {lang === 'bn' ? 'বিস্তারিত বিষয়বস্তু *' : 'Full Detailed Notice Body *'}
              </label>
              <textarea
                rows={6}
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                placeholder={lang === 'bn' ? 'সম্পূর্ণ নোটিশের বিবরণ লিখুন (একাধিক অনুচ্ছেদ)' : 'Write the complete notice body (multiple paragraphs)'}
                className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#94A3B8] dark:border-[#333333] dark:bg-[#0A0A0A] dark:text-[#F8FAFC] dark:placeholder:text-[#475569] focus:border-[#00796B] dark:focus:border-[#26A69A] outline-none resize-y"
              />
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex-1 min-w-[180px]">
                <label className="block text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1">
                  {lang === 'bn' ? 'বিভাগ' : 'Category'}
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as Category }))}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-sm text-[#0F172A] dark:border-[#333333] dark:bg-[#0A0A0A] dark:text-[#F8FAFC] focus:border-[#00796B] dark:focus:border-[#26A69A] outline-none"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {lang === 'bn' ? CATEGORY_LABELS_BN[c] : c}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-end gap-2 pb-0.5">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, isPublished: !f.isPublished }))}
                  className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                    form.isPublished
                      ? 'border-[#00796B]/40 bg-[#00796B]/10 text-[#00796B] dark:border-[#26A69A]/40 dark:bg-[#26A69A]/10 dark:text-[#26A69A]'
                      : 'border-[#E2E8F0] text-[#475569] dark:border-[#333333] dark:text-[#94A3B8]'
                  }`}
                >
                  {form.isPublished ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Circle className="h-4 w-4" />
                  )}
                  {form.isPublished
                    ? lang === 'bn' ? 'প্রকাশিত' : 'Published'
                    : lang === 'bn' ? 'খসড়া' : 'Draft'}
                </button>
              </div>
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-[#D32F2F]/30 bg-[#D32F2F]/10 px-3 py-2 text-xs text-[#D32F2F] dark:border-[#FF4D4D]/30 dark:bg-[#FF4D4D]/10 dark:text-[#FF4D4D]">
              {error}
            </p>
          )}

          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center rounded-lg bg-[#00796B] px-5 py-2 text-xs font-semibold text-white hover:bg-[#00695C] dark:bg-[#26A69A] dark:text-[#050505] disabled:opacity-60 transition-colors"
            >
              {saving
                ? lang === 'bn' ? 'সংরক্ষণ হচ্ছে...' : 'Saving...'
                : lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save Notification'}
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="rounded-lg border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#475569] hover:border-[#D32F2F] hover:text-[#D32F2F] dark:border-[#333333] dark:text-[#94A3B8] transition-colors"
            >
              {lang === 'bn' ? 'বাতিল' : 'Cancel'}
            </button>
          </div>
        </div>
      )}

      {/* Notifications List */}
      {notifications.length === 0 ? (
        <div className="rounded-xl border border-[#E2E8F0] bg-white p-10 dark:border-[#222222] dark:bg-[#121212] text-center">
          <Bell className="mx-auto h-10 w-10 text-[#CBD5E1] dark:text-[#334155]" />
          <p className="mt-3 text-sm text-[#475569] dark:text-[#94A3B8]">
            {lang === 'bn' ? 'এখনো কোনো নোটিফিকেশন তৈরি হয়নি।' : 'No notifications yet. Create your first one above.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => {
            const cat = (CATEGORIES.includes(n.category as Category) ? n.category : 'General') as Category;
            const isExpanded = expandedId === n.id;
            return (
              <article
                key={n.id}
                className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-[#222222] dark:bg-[#121212] space-y-2"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${CATEGORY_COLOR[cat]}`}>
                        {lang === 'bn' ? CATEGORY_LABELS_BN[cat] : cat}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                          n.isPublished
                            ? 'bg-[#00796B]/10 text-[#00796B] dark:bg-[#26A69A]/10 dark:text-[#26A69A]'
                            : 'bg-[#475569]/10 text-[#475569] dark:bg-[#94A3B8]/10 dark:text-[#94A3B8]'
                        }`}
                      >
                        {n.isPublished ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : (
                          <Circle className="h-3 w-3" />
                        )}
                        {n.isPublished
                          ? lang === 'bn' ? 'প্রকাশিত' : 'Published'
                          : lang === 'bn' ? 'খসড়া' : 'Draft'}
                      </span>
                      <span className="text-[11px] font-mono text-[#94A3B8]">
                        {new Date(n.createdAt).toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
                          year: 'numeric', month: 'short', day: 'numeric',
                        })}
                      </span>
                    </div>
                    <h3 className="font-sans text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC] leading-snug">
                      {n.title}
                    </h3>
                    <p
                      className={`text-xs text-[#475569] dark:text-[#94A3B8] leading-relaxed ${
                        isExpanded ? '' : 'line-clamp-2'
                      }`}
                    >
                      {isExpanded ? n.content : n.summary}
                    </p>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : n.id)}
                      className="text-[11px] font-semibold text-[#00796B] dark:text-[#26A69A] hover:underline"
                    >
                      {isExpanded
                        ? lang === 'bn' ? 'সংকুচিত করুন' : 'Collapse'
                        : lang === 'bn' ? 'বিস্তারিত পড়ুন' : 'Read full content'}
                    </button>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(n)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#00796B] hover:text-[#00796B] dark:border-[#333333] dark:text-[#94A3B8] dark:hover:border-[#26A69A] dark:hover:text-[#26A69A] transition-colors"
                    >
                      <Edit2 className="h-3.5 w-3.5" />
                      {lang === 'bn' ? 'সম্পাদনা' : 'Edit'}
                    </button>
                    {isSuperAdmin && (
                      <button
                        type="button"
                        onClick={() => handleDelete(n.id)}
                        disabled={deleting === n.id}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#D32F2F]/30 px-3 py-1.5 text-xs font-semibold text-[#D32F2F] hover:bg-[#D32F2F]/10 dark:border-[#FF4D4D]/30 dark:text-[#FF4D4D] disabled:opacity-50 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        {deleting === n.id
                          ? lang === 'bn' ? 'মুছছে...' : 'Deleting...'
                          : lang === 'bn' ? 'মুছুন' : 'Delete'}
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
