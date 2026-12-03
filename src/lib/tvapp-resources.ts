// TVAPP 資源數據 - 從 https://github.com/youhunwl/TVAPP 整理
export interface TVAppResource {
  name: string;
  version: string;
  category: '影视' | '直播' | 'K歌' | '娱乐' | '工具' | '运动健身' | '教育学习' | '其他';
  downloadUrl: string;
  status: '🟢' | '🔴';
  description: string;
}

export const TVAPP_RESOURCES: TVAppResource[] = [
  // 影视类
  { name: 'TVBox', version: '20261111', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/TVBox', status: '🟢', description: '空盒原版，分为白壳和黑壳版，需配置接口源' },
  { name: '影视仓', version: 'v6.2.10', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/影视仓/影视仓-TV6.2.10-32位.apk', status: '🟢', description: '安卓6.0及以上，需设置接口源' },
  { name: '影视仓V3', version: 'v3.0.36', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/影视仓/影视仓V3稳定版-3.0.36_兼容安卓4.apk', status: '🟢', description: 'V3版本兼容安卓4.4以下' },
  { name: '月光宝盒Box', version: '20251017', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/月光宝盒/月光宝盒Box1017.apk', status: '🟢', description: '单仓版本，内置数据源，全接口AI过滤广告' },
  { name: '月光宝盒Max', version: '20260119', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/月光宝盒/月光宝盒Max0119.apk', status: '🟢', description: 'MAX版是多仓线路源，默认是宝盒的站源' },
  { name: '月光宝盒PLUS', version: '20250601', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/月光宝盒/月光宝盒PLUS0601.apk', status: '🟢', description: 'PLUS版本功能较全，支持点播+直播' },
  { name: 'FongMi影视', version: 'v5.9.0', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/FongMi影视', status: '🟢', description: '蜂蜜影视' },
  { name: 'OK影视', version: 'v5.1.6', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/OK影视/OK影视-电视版-5.1.6.apk', status: '🟢', description: '标准版' },
  { name: 'OK影视Pro', version: 'v5.2.1', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/OK影视/README.md', status: '🟢', description: '多了在线字幕/弹幕搜索、VLC、MPV等功能' },
  { name: '欧歌影视', version: 'v6.1.7', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/欧617.apk', status: '🟢', description: '集成多种影视资源的免费电视软件' },
  { name: '七星影仓', version: 'v6.1.7', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/七星影仓6.1.7-251103修复版(点配置点确定).apk', status: '🔴', description: '基于影视仓内置接口源' },
  { name: '七星影仓V3', version: 'v3.0.35', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/七星影仓-V3版-安卓4.x系统专用(点配置点确定).apk', status: '🟢', description: '基于影视仓V3稳定版，兼容安卓4.4以下' },
  { name: '小苹果影视', version: 'v1.6.2', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/小苹果影视盒子-release-1.6.2.apk', status: '🟢', description: '内置上百线路资源，免输入接口' },
  { name: '及时雨影视', version: 'v1.0.8', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/JSYBOX-release1.0.8.apk', status: '🟢', description: '新增缓存下载功能' },
  { name: '好好看TV版', version: 'v1.2.1', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/好好看/好好看TV版1.2.1-Android6.0以上.apk', status: '🟢', description: '纯净无广告，汇集Netflix等资源' },
  { name: '小猫影视', version: 'v2.6.0-1', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/小猫影视', status: '🟢', description: '全平台影视播放器，支持 VOD/JS 扩展源' },
  { name: 'XMBOX', version: 'v3.1.7', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/XMBOX', status: '🟢', description: '界面简洁的Android视频播放器盒子' },
  { name: '动漫鸭', version: 'v10.1.0', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/动漫鸭_10.1.0.apk', status: '🟢', description: '内置源的全新影视TV播放器' },
  { name: 'FM影视内置共存版', version: 'v5.4.2', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/FongMi影视/内置共存版', status: '🟢', description: '内置多仓线路，默认网盘线路支持超清4K' },
  { name: '新五岳影视TV', version: 'v2.3.9', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/新五岳影视TV4K.apk', status: '🟢', description: '免扫4K神器，可看直播' },
  { name: 'OK影视内置共存版', version: 'v5.1.6', category: '影视', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/影视/OK影视/内置共存版', status: '🟢', description: '内置多仓线路，支持超清4K原画' },

  // 直播类
  { name: '观屿TV（VoyaTV）', version: 'v0.5.3', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/观屿TV/README.md', status: '🟢', description: '支持 M3U/M3U8/TXT、EPG 节目单和频道收藏' },
  { name: '我的电视', version: 'v1.3.9.8', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/my-tv-0_1.3.9.8.apk', status: '🟢', description: '无广无购物的电视直播，带直播源库' },
  { name: '酷9直播', version: 'v2.0.4', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/酷9直播', status: '🟢', description: '免费的TV端电视直播软件' },
  { name: 'HTV直播', version: 'v5.1.0', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/HTV-v5.1.0.apk', status: '🟢', description: '开源版，兼容Android 4.4和IPv4' },
  { name: '小飞电视', version: 'v2.9.0', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/xiaofeitv-2.9.0.apk', status: '🟢', description: '播放高清电视节目' },
  { name: '千寻直播', version: 'v1.1.5', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/千寻TV_1.1.5.apk', status: '🟢', description: '支持语音换台' },
  { name: '星火直播', version: 'v1.0.52', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/星火海外版_1.0.52-cs.apk', status: '🟢', description: '完全免费，5000+频道' },
  { name: '纯粹直播TV', version: 'v3.0.2', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/纯粹直播', status: '🟢', description: '整合B站、某鱼、虎牙、某抖等7大平台' },
  { name: 'SimpleLiveTV', version: 'v1.7.9', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/SimpleLive/TV版1.7.9/SimpleLive-TV-tv_v1.7.9-TV版64位.apk', status: '🟢', description: '聚合抖音、斗鱼、虎牙、哔哩哔哩直播' },
  { name: '直播电视', version: 'v20260329', category: '直播', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/电视直播/zbds_v20260329.apk', status: '🟢', description: '手机电视通用，10000+节目源' },

  // K歌类
  { name: '全民K歌(MV版)', version: 'v5.9.0.1', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/全民K歌TV版-5.9.0.1免登录无限制_teyond.apk', status: '🟢', description: '无广告免会员无限制版' },
  { name: '咪咕爱唱', version: 'v9.9.012', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/咪咕爱唱_9.9.012.apk', status: '🟢', description: 'VIP版' },
  { name: '家庭KTV', version: 'v1.16', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/家庭ktv1.1.6_最新版.apk', status: '🟢', description: '部分机型扫码点歌提示软件未启动' },
  { name: '想唱就唱修复版', version: 'v2.15.63', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K%E6%AD%8C/%E6%83%B3%E5%94%B1%E5%B0%B1%E5%94%B1%E4%BF%AE%E5%A4%8D%E7%89%88v2.15.63.apk', status: '🟢', description: '手机/TV通用，解锁会员版' },
  { name: '金音KTV·金尊专享会员版', version: 'v3.15.64', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/金音', status: '🟢', description: '手机/TV通用，解锁会员版' },
  { name: '爱唱KTV会员版', version: 'v2.16.58', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/爱唱KTV-v2.16.58会员版.apk', status: '🟢', description: '手机/TV通用，解锁会员版' },
  { name: '智能K歌解锁VIP版', version: 'v2.17.48', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/智能K歌_2.17.48.2505081546_V2修复版.apk', status: '🟢', description: '手机/TV通用，支持扫码点歌' },
  { name: '智享K歌', version: 'v2.16.58', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/智享K歌_2.16.58.2411111420.apk', status: '🟢', description: '手机/TV通用，解锁会员版' },
  { name: '蓝音', version: 'v2.15.68', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/蓝音_2.15.68.2401261132.apk', status: '🟢', description: '手机/TV通用，解锁会员版' },
  { name: '随畅KTV', version: 'v3.24.09.03', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/随畅KTV_v3.24.09.03-会员.apk', status: '🟢', description: '注意如果有让你更新付费切勿相信' },
  { name: '蓝调KTV', version: 'v3.26.74', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/蓝调KTV_3.26.74.apk', status: '🟢', description: '注意如果有让你更新付费切勿相信' },
  { name: '麦动KTV', version: 'v2.1.18', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/麦动-2.1.18.apk', status: '🟢', description: '开源版的K歌软件' },
  { name: 'IKTV', version: 'v80.3.0', category: 'K歌', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/K歌/IKTV-80.3.0-电视免费k歌.apk', status: '🟢', description: '最新修复版，切勿更新' },

  // 娱乐类
  { name: '茱元游戏TV', version: 'v2.9.3', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/茱元游戏TV-2.9.3.apk', status: '🟢', description: '万款海量游戏终身永久免费玩' },
  { name: '酷咖游戏', version: '20250404', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/酷咖游戏.apk', status: '🟢', description: '支持FC、MD、SFC等众多经典游戏' },
  { name: 'bilibiliTV版 BBLL', version: 'v1.5.2', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/BBLL5改1.5.2.apk', status: '🟢', description: '哔哩哔哩TV第三方版，支持弹幕功能' },
  { name: '哔哩哔哩TV版', version: 'v1.6.6', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/哔哩哔哩_1.6.6_v11正式版.apk', status: '🟢', description: 'V11 正式版' },
  { name: 'BV', version: 'v0.3.15', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/BV_892_0.3.15.r892.9828b58d.release_default_universal.apk', status: '🟢', description: '国内免翻可用，拒绝神秘力量' },
  { name: 'BiliTV', version: 'v1.2.2', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/BiliTV-1.2.2.apk', status: '🟢', description: '又一款第三方哔哩哔哩客户端' },
  { name: '囧次元', version: 'v1.0.0.0', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/囧次元TV_1.0.0.0.apk', status: '🟢', description: '支持安卓+TV双端，涵盖日漫、国漫、剧场' },
  { name: '戏曲多多', version: 'v9.9.9', category: '娱乐', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/娱乐应用/戏曲多多TV_老版本免费版.apk', status: '🟢', description: '为喜爱戏曲的朋友提供戏曲评书大全等' },

  // 工具类
  { name: '野草助手', version: 'v2.0.13', category: '工具', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/实用工具/野草助手-TV版-v2.0.13.apk', status: '🟢', description: '方便用户快捷在电视端安装应用' },
  { name: '应用管家', version: 'v1.9.1', category: '工具', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/实用工具/应用管家_1.9.1_公签版.apk', status: '🟢', description: '管理电视应用、文件，还能提取电视应用' },
  { name: 'MT 管理器', version: 'v2.18.4', category: '工具', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/实用工具/MT管理器2.18.4.apk', status: '🟢', description: '文件管理工具和APK逆向修改神器' },
  { name: 'NP 管理器', version: 'v3.1.21', category: '工具', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/实用工具/NP管理器-3.1.21.apk', status: '🟢', description: '文件管理工具和APK逆向修改神器' },

  // 运动健身类
  { name: 'Keep健身TV版', version: 'v3.3.0', category: '运动健身', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/运动健身/Keep_TV_v3.3.0.apk', status: '🟢', description: '免登录永久会员版' },
  { name: '即可运动TV版', version: 'v2.7.3.8', category: '运动健身', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/运动健身/Fittime_TV_2.7.3.8.apk', status: '🟢', description: '所有视频免登陆无限制观看' },
  { name: '每日瑜伽', version: 'v5.4.5', category: '运动健身', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/运动健身/Daily_Yoga_5.4.5.apk', status: '🟢', description: '软件已解锁VIP' },
  { name: 'CIBN糖豆-糖豆广场舞TV版', version: 'v3.2.0', category: '运动健身', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/运动健身/CIBN糖豆v3.2.0-糖豆TV版-会员版_teyond.apk', status: '🟢', description: '解锁会员版' },

  // 教育学习类
  { name: '儿歌多多TV', version: 'v1.3.1.0', category: '教育学习', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/教育学习/儿歌多多TV_1.3.1.0无限制版.apk', status: '🟢', description: '无限制版' },
  { name: '七星智教', version: 'v3.0', category: '教育学习', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/教育学习/七星智教_v3.0(陪伴孩子成长的APP)不支持安卓4.apk', status: '🟢', description: '集教育与娱乐于一体海量教育资源' },
  { name: '宝宝趣学', version: 'v3.0.1', category: '教育学习', downloadUrl: 'https://github.com/youhunwl/TVAPP/raw/refs/heads/main/教育学习/宝宝趣学_v3.0.1.apk', status: '🟢', description: '纯净无限制的TV应用' },
];

// 接口源列表（TVBox/影视仓等影音壳接口配置源）
export const INTERFACE_SOURCES = [
  { name: '游魂多仓', url: 'https://www.iyouhun.com/tv/dc', note: '主源' },
  { name: '游魂多仓（备）', url: 'https://www.iyouhun.com/tv/yh', note: '备用源' },
  { name: '道长接口', url: 'https://cdn.gitmirror.com/bb/xduo/libs/master/index.json', note: '' },
  { name: '南风接口', url: 'https://raw.githubusercontent.com/yoursmile66/TVBox/main/XC.json', note: '' },
  { name: '香雅情', url: 'https://raw.githubusercontent.com/xyq254245/xyqonlinerule/main/XYQTVBox.json', note: '' },
  { name: '宝盒VIP', url: 'https://raw.githubusercontent.com/guot55/YGBH/main/vip2.json', note: '' },
  { name: '真心', url: 'https://www.252035.xyz/z/FongMi.json', note: '' },
  { name: '小盒子单仓', url: 'http://xhztv.top/xhz', note: '' },
  { name: '小盒子4K', url: 'http://xhztv.top/4k.json', note: '' },
  { name: '东篱线路', url: 'https://raw.githubusercontent.com/chitue/dongliTV/main/api.json', note: '' },
  { name: '嗷呜线路', url: 'https://9763.kstore.vip/aowu.json', note: '' },
  { name: 'L佬线路', url: 'https://android.lushunming.qzz.io/json/index.json', note: '' },
  { name: '星光影库', url: 'https://xkykmovie.com/api/tvbox/config', note: '' },
  { name: '潇洒单仓', url: 'https://9877.kstore.space/AnotherDS/api.json', note: '' },
  { name: '小盒子多仓', url: 'http://xhztv.top/dc/', note: '' },
  { name: '拾光多仓', url: 'http://xmbjm.fh4u.org/dc.txt', note: '' },
];

// 直播源列表
export const LIVE_SOURCES = [
  { name: '游魂直播源', url: 'https://www.iyouhun.com/tv/zb', note: '' },
  { name: '直播电视IPV4', url: 'https://live.zbds.top/tv/iptv4.txt', note: '' },
  { name: '咪咕IPTV', url: 'https://develop202.github.io/migu_video/interface.txt', note: '' },
  { name: 'IPTV 默认源', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/result.m3u', note: '' },
  { name: 'IPTV IPv4', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv4/result.m3u', note: '' },
  { name: 'IPTV IPv6', url: 'https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv6/result.m3u', note: '' },
  { name: 'myIPTV IPv4', url: 'https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv4.m3u', note: '' },
  { name: 'myIPTV IPv6', url: 'https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv6.m3u', note: '' },
  { name: 'BurningC4', url: 'https://raw.githubusercontent.com/BurningC4/Chinese-IPTV/master/TV-IPV4.m3u', note: '' },
  { name: '茶客源', url: 'https://raw.githubusercontent.com/vamoschuck/TV/main/M3U', note: '' },
  { name: '范明明直播源', url: 'https://raw.githubusercontent.com/fanmingming/live/main/tv/m3u/ipv6.m3u', note: '' },
  { name: 'YueChan 直播源', url: 'https://raw.githubusercontent.com/YueChan/Live/main/IPTV.m3u', note: '' },
  { name: '世界各地免费电视频道', url: 'https://iptv-org.github.io/iptv/index.m3u', note: '海外源' },
];
