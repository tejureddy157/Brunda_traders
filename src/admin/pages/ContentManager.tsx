import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Globe, Save, RefreshCw } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface ContentItem {
  id: string;
  key: string;
  label: string;
  value: string;
  content_type: string;
  section: string;
}

const SECTIONS = ['hero', 'about', 'contact', 'social', 'legal'];

export default function ContentManager() {
  const { toast } = useOutletContext<any>();
  const [content, setContent] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [localValues, setLocalValues] = useState<Record<string, string>>({});

  const fetchContent = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase.from('site_content').select('*').order('section');
    if (error) toast.error('Failed to load content');
    else {
      setContent(data ?? []);
      const vals: Record<string, string> = {};
      (data ?? []).forEach((c) => { vals[c.key] = c.value ?? ''; });
      setLocalValues(vals);
    }
    setLoading(false);
  }, [toast]);

  useEffect(() => { fetchContent(); }, [fetchContent]);

  const handleSave = async (item: ContentItem) => {
    setSaving(item.key);
    const { error } = await supabase
      .from('site_content')
      .update({ value: localValues[item.key] ?? '', updated_at: new Date().toISOString() })
      .eq('id', item.id);
    if (error) toast.error('Save failed', error.message);
    else toast.success('Saved!', `"${item.label}" updated on website`);
    setSaving(null);
  };

  const saveAll = async () => {
    setSaving('all');
    for (const item of content.filter((c) => c.section === activeSection)) {
      await supabase
        .from('site_content')
        .update({ value: localValues[item.key] ?? '', updated_at: new Date().toISOString() })
        .eq('id', item.id);
    }
    toast.success('Section saved', 'All changes applied to the website');
    setSaving(null);
  };

  const sectionItems = content.filter((c) => c.section === activeSection);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Website Content</h1>
          <p className="text-stone-500 text-sm">Edit website content — changes appear instantly</p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchContent} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-3 py-2 rounded-xl text-sm hover:bg-stone-50">
            <RefreshCw size={14} />Refresh
          </button>
          <button onClick={saveAll} disabled={saving === 'all'} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm">
            <Save size={14} />
            {saving === 'all' ? 'Saving...' : 'Save Section'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Sidebar sections */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 lg:col-span-1 h-fit">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Sections</p>
          <div className="space-y-1">
            {SECTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setActiveSection(s)}
                className={`w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${activeSection === s ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'}`}
              >
                <Globe size={14} />
                {s}
                <span className="ml-auto text-xs opacity-60">
                  {content.filter((c) => c.section === s).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content editor */}
        <div className="lg:col-span-3 space-y-4">
          {loading ? (
            [...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border border-stone-100 p-5 animate-pulse">
                <div className="h-4 bg-stone-200 rounded w-1/3 mb-3" />
                <div className="h-20 bg-stone-100 rounded" />
              </div>
            ))
          ) : sectionItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-100 p-10 text-center text-stone-400">No content in this section</div>
          ) : (
            sectionItems.map((item) => (
              <div key={item.key} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <label className="block font-semibold text-stone-800 text-sm">{item.label}</label>
                    <span className="text-xs text-stone-400 font-mono">{item.key}</span>
                  </div>
                  <button
                    onClick={() => handleSave(item)}
                    disabled={saving === item.key}
                    className="flex items-center gap-1.5 text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-700 px-3 py-1.5 rounded-lg transition-colors"
                  >
                    <Save size={12} />
                    {saving === item.key ? 'Saving...' : 'Save'}
                  </button>
                </div>

                {item.content_type === 'html' || (item.value?.length ?? 0) > 80 || item.key.includes('body') ? (
                  <textarea
                    rows={4}
                    value={localValues[item.key] ?? ''}
                    onChange={(e) => setLocalValues((prev) => ({ ...prev, [item.key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none font-mono"
                  />
                ) : (
                  <input
                    type={item.content_type === 'url' ? 'url' : 'text'}
                    value={localValues[item.key] ?? ''}
                    onChange={(e) => setLocalValues((prev) => ({ ...prev, [item.key]: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
