import Link from 'next/link';

import { TVAPP_RESOURCES, INTERFACE_SOURCES, LIVE_SOURCES } from '@/lib/tvapp-resources';

const categories = [
  { key: '影视', label: '影视点播', icon: '🎬' },
  { key: '直播', label: '电视直播', icon: '📺' },
  { key: 'K歌', label: 'K歌音乐', icon: '🎤' },
  { key: '娱乐', label: '娱乐应用', icon: '🎮' },
  { key: '工具', label: '实用工具', icon: '🔧' },
  { key: '运动健身', label: '运动健身', icon: '💪' },
  { key: '教育学习', label: '教育学习', icon: '📚' },
] as const;

export default function AppsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">TVAPP 优质应用资源</h1>
        <p className="text-gray-600">
          收集整合自 <a href="https://github.com/youhunwl/TVAPP" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">youhunwl/TVAPP</a>，涵盖影视、直播、K歌、工具、游戏等类型。
        </p>
        <p className="text-sm text-gray-500 mt-1">
          ⚠️ 所有资源仅用于个人学习使用，严禁商用。
        </p>
      </header>

      {/* 接口源 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📡 接口源（TVBox / 影视仓等）</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 font-medium text-gray-700">名称</th>
                <th className="px-4 py-3 font-medium text-gray-700 w-1/3">接口地址</th>
                <th className="px-4 py-3 font-medium text-gray-700">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {INTERFACE_SOURCES.map((src) => (
                <tr key={src.name}>
                  <td className="px-4 py-3">{src.name}</td>
                  <td className="px-4 py-3">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline break-all text-xs"
                    >
                      {src.url}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{src.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 直播源 */}
      <section className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">🌟 直播源（M3U / IPTV）</h2>
        <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-4 py-3 font-medium text-gray-700">名称</th>
                <th className="px-4 py-3 font-medium text-gray-700 w-1/3">源地址</th>
                <th className="px-4 py-3 font-medium text-gray-700">备注</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {LIVE_SOURCES.map((src) => (
                <tr key={src.name}>
                  <td className="px-4 py-3">{src.name}</td>
                  <td className="px-4 py-3">
                    <a
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline break-all text-xs"
                    >
                      {src.url}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{src.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* APP 资源 */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📱 应用资源列表</h2>
        {categories.map((cat) => {
          const items = TVAPP_RESOURCES.filter((r) => r.category === cat.key);
          if (items.length === 0) return null;
          return (
            <div key={cat.key} className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span>{cat.icon}</span> {cat.label}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((app) => (
                  <div key={app.name} className="bg-white border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-gray-900">{app.name}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-green-100 text-green-700">{app.status}</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">{app.version}</div>
                    <p className="text-xs text-gray-500 mb-3 line-clamp-2">{app.description}</p>
                    <Link
                      href={app.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full flex items-center justify-center px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded transition-colors"
                    >
                      下载
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
