import { getConfig } from '@/lib/config';
import type { AdminConfig } from '@/lib/admin.types';
import Link from 'next/link';

export default async function TVAppPage() {
  let sourceConfig: Array<{ key: string; name: string; api: string; from?: string }> = [];
  let liveConfig: Array<{ key: string; name: string; url: string; from?: string }> = [];

  try {
    const config: AdminConfig | null = await getConfig();
    if (config) {
      sourceConfig = config.SourceConfig || [];
      liveConfig = config.LiveConfig || [];
    }
  } catch {
    // D1 不可用時回退空陣列，前端會顯示提示
  }

  // 只顯示來自 TVAPP 的源
  const tvappSources = sourceConfig.filter((s) => s.from === 'TVAPP');
  const tvappLive = liveConfig.filter((l) => l.from === 'TVAPP');

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <nav className="flex items-center gap-4 mb-8">
          <Link href="/" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-gray-400"
            >
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3" />
            </svg>
            MoonTVPlus
          </Link>
          <span className="text-gray-400 text-xs uppercase tracking-wider">/ TVAPP 資源</span>
        </nav>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">TVAPP 影視資源</h1>
        <p className="text-gray-600 mb-8">
          整合自 <a href="https://github.com/youhunwl/TVAPP" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">youhunwl/TVAPP</a>。
          接口源可供 TVBox / 影视仓 APP 配置使用；直播源可直接在本站播放。
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 接口源 */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-600"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
              <h2 className="text-xl font-semibold text-gray-900">TVBox / 影视仓 接口源</h2>
              <span className="ml-auto text-sm text-gray-500">{tvappSources.length} 個源</span>
            </div>

            {tvappSources.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>未偵測到接口源，請先執行 D1 匯入（見下方說明）。</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tvappSources.map((source) => (
                  <div key={source.key} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-blue-50 flex items-center justify-center text-blue-600 text-sm font-medium">
                        {(source.from || 'TVAPP')[0]}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{source.name}</div>
                        <div className="text-xs text-gray-500">{source.from || 'TVAPP'}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-400 truncate max-w-xs" title={source.api}>{source.api}</span>
                      <button
                        onClick={() => copyToClipboard(source.api)}
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded transition-colors"
                        title="複製 API"
                        aria-label="複製 API"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="8" x="8" y="8" rx="2" ry="2"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/></svg>
                      </button>
                      <a
                        href={source.api}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-gray-100 rounded transition-colors"
                        title="打開 API"
                        aria-label="打開 API"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* 直播源 */}
          <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-2 mb-6">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-500"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              <h2 className="text-xl font-semibold text-gray-900">直播源</h2>
              <span className="ml-auto text-sm text-gray-500">{tvappLive.length} 個源</span>
            </div>

            {tvappLive.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p>未偵測到直播源，請先執行 D1 匯入（見下方說明）。</p>
              </div>
            ) : (
              <div className="space-y-3">
                {tvappLive.map((source) => (
                  <div key={source.key} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-red-50 flex items-center justify-center text-red-600 text-sm font-medium">
                        {(source.from || 'TVAPP')[0]}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{source.name}</div>
                        <div className="text-xs text-gray-500">{source.from || 'TVAPP'} · 直播</div>
                      </div>
                    </div>
                    <Link
                      href={`/live?source=${encodeURIComponent(source.key)}`}
                      className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded hover:bg-blue-700 transition-colors whitespace-nowrap"
                    >
                      播放
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* 匯入說明 */}
        <section className="mt-12 bg-gray-900 rounded-xl p-6 text-gray-300">
          <h3 className="text-white font-semibold mb-4">如何將 TVAPP 資源匯入 D1？</h3>
          <pre className="bg-gray-800 rounded p-4 text-xs overflow-x-auto text-gray-300 mb-4"><code className="block">
wrangler d1 backups create moontvplus
node scripts/import-tvapp-to-d1.js --apply
wrangler d1 execute moontvplus --remote --file=scripts/d1-import-tvapp.sql
          </code></pre>
          <p className="text-sm">
            執行後，接口源與直播源將寫入 D1 <code className="text-blue-400">admin_config</code> 表，前端頁面即可自動顯示並播放。
          </p>
        </section>
      </div>
    </div>
  );
}

function copyToClipboard(text: string) {
  if (typeof navigator === 'undefined' || !navigator.clipboard) return;
  navigator.clipboard.writeText(text);
}
