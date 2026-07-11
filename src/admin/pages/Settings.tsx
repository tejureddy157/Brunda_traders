import { useEffect, useState, useCallback } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Save, RefreshCw, Settings as SettingsIcon } from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface Setting {
  id: string;
  key: string;
  label: string;
  value: string;
  category: string;
}

const CATEGORIES: { key: string; label: string }[] = [
  { key: 'general', label: 'General' },
  { key: 'contact', label: 'Contact' },
  { key: 'address', label: 'Address' },
  { key: 'pricing', label: 'Pricing & Tax' },
  { key: 'payment', label: 'Payment' },
  { key: 'legal', label: 'Legal' },
];

export default function Settings() {
  const { toast } = useOutletContext<any>();
  const [settings, setSettings] = useState<Setting[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeCategory, setActiveCategory] = useState('general');
  const [localValues, setLocalValues] = useState<Record<string, string>>({});

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    const { data } = await supabase.from('business_settings').select('*').order('category');
    setSettings(data ?? []);
    const vals: Record<string, string> = {};
    (data ?? []).forEach((s) => { vals[s.key] = s.value ?? ''; });
    setLocalValues(vals);
    setLoading(false);
  }, []);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const saveCategory = async () => {
    setSaving(true);
    const items = settings.filter((s) => s.category === activeCategory);
    for (const item of items) {
      await supabase
        .from('business_settings')
        .update({ value: localValues[item.key] ?? '', updated_at: new Date().toISOString() })
        .eq('id', item.id);
    }
    toast.success('Settings saved', 'Changes applied successfully');
    setSaving(false);
  };

  const categorySettings = settings.filter((s) => s.category === activeCategory);

  const isSensitive = (key: string) =>
    key.includes('password') || key.includes('account_number') || key.includes('upi_id');

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-stone-800" style={{ fontFamily: 'Playfair Display, serif' }}>Business Settings</h1>
          <p className="text-stone-500 text-sm">Configure your business information</p>
        </div>
        <div className="flex gap-2">
          <button onClick={fetchSettings} className="flex items-center gap-2 bg-white border border-stone-200 text-stone-600 px-3 py-2 rounded-xl text-sm hover:bg-stone-50">
            <RefreshCw size={14} />Refresh
          </button>
          <button onClick={saveCategory} disabled={saving} className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-xl text-sm font-semibold shadow-sm">
            <Save size={14} />
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-5">
        {/* Sidebar */}
        <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 h-fit">
          <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-3">Categories</p>
          <div className="space-y-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`w-full text-left flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${activeCategory === cat.key ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'}`}
              >
                <SettingsIcon size={14} />
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Settings form */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6">
            <h2 className="font-bold text-stone-800 mb-5">
              {CATEGORIES.find((c) => c.key === activeCategory)?.label} Settings
            </h2>

            {loading ? (
              <div className="space-y-4">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-3 bg-stone-200 rounded w-1/4 mb-2" />
                    <div className="h-10 bg-stone-100 rounded" />
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {categorySettings.map((setting) => (
                  <div key={setting.key}>
                    <label className="block text-sm font-medium text-stone-700 mb-1.5">
                      {setting.label}
                      <span className="text-xs text-stone-400 font-normal ml-2">({setting.key})</span>
                    </label>
                    <input
                      type={isSensitive(setting.key) ? 'password' : setting.key.includes('email') ? 'email' : 'text'}
                      value={localValues[setting.key] ?? ''}
                      onChange={(e) => setLocalValues((prev) => ({ ...prev, [setting.key]: e.target.value }))}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 transition-all"
                    />
                  </div>
                ))}

                {categorySettings.length === 0 && (
                  <p className="text-stone-400 text-sm text-center py-8">No settings in this category</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
