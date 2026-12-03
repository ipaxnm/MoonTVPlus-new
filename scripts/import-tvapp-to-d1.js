// TVAPP → MoonTVPlus D1 匯入腳本（做法三 v2）
// 用途：將 TVAPP (youhunwl/TVAPP) 的接口源與直播源轉換為
// MoonTVPlus D1 admin_config 中的 SourceConfig / LiveConfig，
// 讓網站內建支援 TVBox 接口源配置與直播源播放。
//
// 執行方式（需 CLOUDFLARE_API_TOKEN）：
//   node scripts/import-tvapp-to-d1.js   # 預覽 SQL 與 wrangler 指令
//   node scripts/import-tvapp-to-d1.js --apply  # 寫入 scripts/d1-import-tvapp.sql
//
// 然後用 wrangler 執行：
//   wrangler d1 execute moontvplus --remote --file=scripts/d1-import-tvapp.sql

const fs = require('fs');
const path = require('path');

const APPLY = process.argv.includes('--apply');

// ============ 1. TVAPP 接口源（SourceConfig）===========
// 來源：https://raw.githubusercontent.com/youhunwl/TVAPP/main/README.md 接口源章節
const SINGLE_SOURCES = [
  { key: 'fantaiying', name: '飯太硬接口', api: 'http://www.饭太硬.net/tv', from: 'TVAPP' },
  { key: 'feimao', name: '肥猫接口', api: 'http://肥猫.net', from: 'TVAPP' },
  { key: 'moyuer', name: '摸鱼儿接口', api: 'http://我不是.摸鱼儿.top', from: 'TVAPP' },
  { key: 'wangxiaoer', name: '王小二放牛娃接口', api: 'http://tvbox.王二小放牛娃.top', from: 'TVAPP' },
  { key: 'wangxiaoer_new', name: '王小二放牛娃新接口', api: 'https://9280.kstore.vip/newwex.json', from: 'TVAPP' },
  { key: 'jibimi', name: '哈基米', api: 'https://17264.kstore.space/哈基米.png', from: 'TVAPP' },
  { key: 'dongcheng', name: '动漫城接口', api: 'https://www.yingm.cc/dm/dm.json', from: 'TVAPP' },
  { key: 'junlao', name: '俊佬接口', api: 'http://home.jundie.top:81/top98.json', from: 'TVAPP' },
  { key: 'daochang', name: '道长接口', api: 'https://cdn.gitmirror.com/bb/xduo/libs/master/index.json', from: 'TVAPP' },
  { key: 'nanfeng', name: '南风接口', api: 'https://raw.githubusercontent.com/yoursmile66/TVBox/main/XC.json', from: 'TVAPP' },
  { key: 'cainisi', name: '菜妮丝接口', api: 'https://tv.菜妮丝.top', from: 'TVAPP' },
  { key: 'hg', name: 'HG接口', api: 'https://api.hgyx.vip/hgyx.json', from: 'TVAPP' },
  { key: 'dxawi', name: 'dxawi', api: 'https://dxawi.github.io/0/0.json', from: 'TVAPP' },
  { key: 'xiahezi_single', name: '小盒子单仓', api: 'http://xhztv.top/xhz', from: 'TVAPP' },
  { key: 'xiahezi_4k', name: '小盒子4K', api: 'http://xhztv.top/4k.json', from: 'TVAPP' },
  { key: 'xiayiqing', name: '香雅情', api: 'https://raw.githubusercontent.com/xyq254245/xyqonlinerule/main/XYQTVBox.json', from: 'TVAPP' },
  { key: 'baohuovip', name: '宝盒VIP', api: 'https://raw.githubusercontent.com/guot55/YGBH/main/vip2.json', from: 'TVAPP' },
  { key: 'zhixin', name: '真心', api: 'https://www.252035.xyz/z/FongMi.json', from: 'TVAPP' },
  { key: 'gaotian', name: '高天流云', api: 'https:/raw.githubusercontent.com/gaotianliuyun/gao/master/js.json', from: 'TVAPP' },
  { key: 'fenxiang', name: '分享', api: 'https://raw.githubusercontent.com/maoystv/6/main/000.json', from: 'TVAPP' },
  { key: 'duanju', name: '短剧', api: 'http://box.ufuzi.com/tv/qq/短剧频道/api.json', from: 'TVAPP' },
  { key: 'dongli', name: '东篱线路', api: 'https://raw.githubusercontent.com/chitue/dongliTV/main/api.json', from: 'TVAPP' },
  { key: 'aowu', name: '嗷呜线路', api: 'https://9763.kstore.vip/aowu.json', from: 'TVAPP' },
  { key: 'lushun', name: 'L佬线路', api: 'https://android.lushunming.qzz.io/json/index.json', from: 'TVAPP' },
  { key: 'applecms', name: '苹果CMS资源站', api: 'https://pastebin.com/raw/gtbKvnE1', from: 'TVAPP' },
  { key: 'xinguang', name: '星光影库', api: 'https://xkykmovie.com/api/tvbox/config', from: 'TVAPP' },
];

const MULTI_SOURCES = [
  { key: 'iyouhun_multi', name: '游魂多仓', api: 'https://www.iyouhun.com/tv/dc', from: 'TVAPP' },
  { key: 'iyouhun_multi_bak', name: '游魂多仓（备）', api: 'https://www.iyouhun.com/tv/yh', from: 'TVAPP' },
  { key: 'xiaosa', name: '潇洒单仓', api: 'https://9877.kstore.space/AnotherDS/api.json', from: 'TVAPP' },
  { key: 'xiahezi_multi', name: '小盒子多仓', api: 'http://xhztv.top/dc/', from: 'TVAPP' },
  { key: 'xiahezi_multi_bak', name: '小盒子多仓（备）', api: 'http://xhztv.top/DC.txt', from: 'TVAPP' },
  { key: 'shiguang', name: '拾光多仓', api: 'http://xmbjm.fh4u.org/dc.txt', from: 'TVAPP' },
];

// ============ 2. TVAPP 直播源（LiveConfig）===========
const LIVE_RECOMMENDED = [
  { key: 'iyouhun_live', name: '游魂直播源', url: 'https://www.iyouhun.com/tv/zb', from: 'TVAPP' },
  { key: 'zbds_ipv4', name: '直播电视IPV4', url: 'https://live.zbds.top/tv/iptv4.txt', from: 'TVAPP' },
  { key: 'migu_iptv', name: '咪咕IPTV', url: 'https://develop202.github.io/migu_video/interface.txt', from: 'TVAPP' },
  { key: 'iptv_default', name: 'IPTV 默认源', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/result.m3u', from: 'TVAPP' },
  { key: 'iptv_ipv4', name: 'IPTV IPv4', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv4/result.m3u', from: 'TVAPP' },
  { key: 'iptv_ipv6', name: 'IPTV IPv6', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv6/result.m3u', from: 'TVAPP' },
  { key: 'myiptv_ipv4', name: 'myIPTV IPv4', url: 'https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv4.m3u', from: 'TVAPP' },
  { key: 'myiptv_ipv6', name: 'myIPTV IPv6', url: 'https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv6.m3u', from: 'TVAPP' },
];

const LIVE_IPV4 = [
  { key: 'zbds_ipv4_m3u', name: '直播电视IPV4 (M3U)', url: 'https://live.zbds.top/tv/iptv4.m3u', from: 'TVAPP' },
  { key: 'burningc4', name: 'BurningC4 源', url: 'https://raw.githubusercontent.com/BurningC4/Chinese-IPTV/master/TV-IPV4.m3u', from: 'TVAPP' },
  { key: 'chake', name: '茶客源', url: 'https://raw.githubusercontent.com/vamoschuck/TV/main/M3U', from: 'TVAPP' },
];

const LIVE_IPV6 = [
  { key: 'zbds_ipv6_m3u', name: '直播电视IPV6 (M3U)', url: 'https://live.zbds.top/tv/iptv6.m3u', from: 'TVAPP' },
  { key: 'fanmingming_ipv6', name: '范明明直播源 (IPv6)', url: 'https://raw.githubusercontent.com/fanmingming/live/main/tv/m3u/ipv6.m3u', from: 'TVAPP' },
  { key: 'fanmingming_ipv6_cn', name: '范明明直播源 (国内镜像)', url: 'https://live.fanmingming.cn/tv/m3u/ipv6.m3u', from: 'TVAPP' },
  { key: 'yuechan', name: 'YueChan 直播源', url: 'https://raw.githubusercontent.com/YueChan/Live/main/IPTV.m3u', from: 'TVAPP' },
];

const LIVE_MIXED = [
  { key: 'kimentanm', name: 'Kimentanm 源 (含IPv6)', url: 'https://raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u', from: 'TVAPP' },
  { key: 'bigbiggrandg', name: 'BigBigGrandG 源', url: 'https://raw.githubusercontent.com/BigBigGrandG/IPTV-URL/release/Gather.m3u', from: 'TVAPP' },
  { key: 'yang_gather', name: 'YanG 集合源', url: 'https://raw.githubusercontent.com/YanG-1989/m3u/main/Gather.m3u', from: 'TVAPP' },
];

const LIVE_OVERSEAS = [
  { key: 'jacktv', name: 'JackTV 直播', url: 'https://php.946985.filegear-sg.me/jackTV.m3u', from: 'TVAPP' },
  { key: 'iptv_org', name: '海外 TV 直播 (iptv-org)', url: 'https://iptv-org.github.io/iptv/index.m3u', from: 'TVAPP' },
  { key: 'epg_cn', name: '中国大陆频道', url: 'https://epg.pw/test_channels.m3u', from: 'TVAPP' },
  { key: 'epg_hk', name: '中国香港频道', url: 'https://epg.pw/test_channels_hong_kong.m3u', from: 'TVAPP' },
  { key: 'epg_mo', name: '中国澳门频道', url: 'https://epg.pw/test_channels_macau.m3u', from: 'TVAPP' },
  { key: 'epg_tw', name: '中国台湾频道', url: 'https://epg.pw/test_channels_taiwan.m3u', from: 'TVAPP' },
  { key: 'iptv_org_tw', name: '中国台湾频道 (iptv-org)', url: 'https://iptv-org.github.io/iptv/countries/tw.m3u', from: 'TVAPP' },
  { key: 'epg_sg', name: '新加坡频道', url: 'https://epg.pw/test_channels_singapore.m3u', from: 'TVAPP' },
  { key: 'epg_my', name: '马来西亚频道', url: 'https://epg.pw/test_channels_malaysia.m3u', from: 'TVAPP' },
  { key: 'free_tv', name: '世界各地免费电视频道', url: 'https://raw.githubusercontent.com/Free-TV/IPTV/master/playlist.m3u8', from: 'TVAPP' },
];

const LIVE_OTHER = [
  { key: 'huya', name: '虎牙一起看', url: 'https://sub.ottiptv.cc/huyayqk.m3u', from: 'TVAPP' },
  { key: 'douyu', name: '斗鱼一起看', url: 'https://sub.ottiptv.cc/douyuyqk.m3u', from: 'TVAPP' },
  { key: 'yy', name: 'YY 轮播', url: 'https://sub.ottiptv.cc/yylunbo.m3u', from: 'TVAPP' },
  { key: 'bilibili', name: '哔哩哔哩直播', url: 'https://sub.ottiptv.cc/bililive.m3u', from: 'TVAPP' },
];

// ============ 3. SQL 生成 ============

function sqlEscape(s) {
  return s.replace(/'/g, "''");
}

function jsonEscape(s) {
  return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
}

function buildSourceConfigArray(items) {
  return '[' + items.map(function(it) {
    return '{"key":"' + jsonEscape(it.key) + '","name":"' + jsonEscape(it.name) + '","api":"' + jsonEscape(it.api) + '","from":"' + jsonEscape(it.from) + '","disabled":false,"proxyMode":"","weight":0}';
  }).join(',') + ']';
}

function buildLiveConfigArray(items) {
  return '[' + items.map(function(it) {
    return '{"key":"' + jsonEscape(it.key) + '","name":"' + jsonEscape(it.name) + '","url":"' + jsonEscape(it.url) + '","from":"' + jsonEscape(it.from) + '","disabled":false,"proxyMode":""}';
  }).join(',') + ']';
}

const allSourceItems = SINGLE_SOURCES.concat(MULTI_SOURCES);
const allLiveItems = LIVE_RECOMMENDED.concat(LIVE_IPV4, LIVE_IPV6, LIVE_MIXED, LIVE_OVERSEAS, LIVE_OTHER);

const sourceConfigJson = buildSourceConfigArray(allSourceItems);
const liveConfigJson = buildLiveConfigArray(allLiveItems);

const sqlStatements = [];

sqlStatements.push('-- TVAPP SourceConfig (接口源) — 共 ' + allSourceItems.length + ' 項');
sqlStatements.push('-- 執行前請先備份 D1：wrangler d1 backups create moontvplus');
sqlStatements.push('');

sqlStatements.push('-- 將 SourceConfig 寫入 admin_config id=1');
sqlStatements.push("UPDATE admin_config SET value = json_set(value, '$.SourceConfig', '" + jsonEscape(sourceConfigJson) + "') WHERE id = 1;");
sqlStatements.push('');

sqlStatements.push('-- TVAPP LiveConfig (直播源) — 共 ' + allLiveItems.length + ' 項');
sqlStatements.push('');

sqlStatements.push('-- 將 LiveConfig 寫入 admin_config id=1');
sqlStatements.push("UPDATE admin_config SET value = json_set(value, '$.LiveConfig', '" + jsonEscape(liveConfigJson) + "') WHERE id = 1;");
sqlStatements.push('');

sqlStatements.push('-- 驗證：查詢寫入結果');
sqlStatements.push('SELECT id, json_extract(value, "$.SourceConfig") AS source_config FROM admin_config WHERE id = 1;');
sqlStatements.push('SELECT id, json_extract(value, "$.LiveConfig") AS live_config FROM admin_config WHERE id = 1;');

const sqlContent = sqlStatements.join('\n') + '\n';

const wranglerCmd = 'wrangler d1 execute moontvplus --remote --file=scripts/d1-import-tvapp.sql';

const report = '\
# TVAPP → D1 匯入報告（做法三 v2）\n\
\n\
## 統計\n\
- 接口源（SourceConfig）：' + allSourceItems.length + ' 項\n\
  - 單仓：' + SINGLE_SOURCES.length + ' 項\n\
  - 多仓：' + MULTI_SOURCES.length + ' 項\n\
- 直播源（LiveConfig）：' + allLiveItems.length + ' 項\n\
  - 推薦在線源：' + LIVE_RECOMMENDED.length + ' 項\n\
  - 純 IPv4：' + LIVE_IPV4.length + ' 項\n\
  - 純 IPv6：' + LIVE_IPV6.length + ' 項\n\
  - 混合 IPv4/IPv6：' + LIVE_MIXED.length + ' 項\n\
  - 海外源：' + LIVE_OVERSEAS.length + ' 項\n\
  - 其他直播源：' + LIVE_OTHER.length + ' 項\n\
\n\
## 目標資料庫\n\
- D1 Database: moontvplus (id: d8ade4ed-78bc-47e1-a413-65599353910e)\n\
- 表：admin_config (id=1)\n\
- 欄位：$.SourceConfig, $.LiveConfig\n\
\n\
## 執行指令（需先設定 CLOUDFLARE_API_TOKEN）\n\
\n\
# 1. 備份 D1（強烈建議)\n\
wrangler d1 backups create moontvplus\n\
\n\
# 2. 執行匯入 SQL\n\
' + wranglerCmd + '\n\
\n\
# 3. 驗證\n\
wrangler d1 execute moontvplus --remote --command="SELECT id, json_extract(value, \'$.SourceConfig\') FROM admin_config WHERE id=1;" --json\n\
wrangler d1 execute moontvplus --remote --command="SELECT id, json_extract(value, \'$.LiveConfig\') FROM admin_config WHERE id=1;" --json\n\
\n\
## 前端頁面\n\
- 建立 /tvapp 頁面展示所有接口源與直播源\n\
- 直播源可直接跳轉至 /live?source=<url> 播放\n\
- 接口源可供 TVBox/影视仓 APP 配置使用\n\
';

console.log(report);

if (APPLY) {
  fs.writeFileSync(path.join(__dirname, 'd1-import-tvapp.sql'), sqlContent);
  console.log('[OK] SQL 已寫入 scripts/d1-import-tvapp.sql');
} else {
  console.log(sqlContent);
  console.log('\n[TIP] 加上 --apply 參數可將 SQL 寫入 scripts/d1-import-tvapp.sql');
}
