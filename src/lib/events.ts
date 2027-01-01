import type { LucideIcon } from "lucide-react";
import { Calendar, Clock, ExternalLink, MapPin, Music, Phone, Sparkles, Store, PartyPopper, Ticket } from "lucide-react";
import posterYearEndBlessing from "@/assets/year-end-blessing-2026.jpg";
import posterLanternMarket from "@/assets/lantern-festival-market-2027.jpg";
import posterWeiyangConcert from "@/assets/weiyang-concert-2027.jpg";

// ─── Types ───────────────────────────────────────────────────────────────────

export type BadgeColor = "sage" | "warm-amber";
export type NoticeColor = "sage" | "warm-amber";

/** 活動提醒區塊：條列式 or 橫幅 */
export type EventNotice =
  | { type: "list"; titleIcon: LucideIcon; title: string; items: string[] }
  | { type: "banner"; icon: LucideIcon; text: string; color: NoticeColor };

export type EventAction = {
  label: string;
  href: string;
  variant: "warm" | "outline";
  leadingIcon?: LucideIcon;
  trailingIcon?: LucideIcon;
  /** Extra className 給 trailingIcon（例如 hover 動畫） */
  trailingIconClass?: string;
  /** true = 用 <Link to>，false/undefined = 用 <a href> 新分頁開啟 */
  isInternal?: boolean;
};

export type UpcomingEvent = {
  id: string;
  image: string;
  imageAlt: string;
  /** 有值時圖片可點擊，連到站內頁面 */
  imageLink?: string;
  /**
   * "cover"（預設）會裁切以填滿欄位；"contain" 完整保留海報內容（適合橫式海報）。
   * 搭配 "contain" 時，元件會自動加上柔和的 sage 漸層背景填補 letterbox 區域。
   */
  imageFit?: "cover" | "contain";
  badge: { icon?: LucideIcon; text: string; color: BadgeColor };
  title: string;
  subtitle?: string;
  description: string;
  meta: Array<{ icon: LucideIcon; text: string }>;
  /** 提醒區塊清單（場次表 + 亮點等）；無提醒時傳空陣列 */
  notices: EventNotice[];
  actions: EventAction[];
};

// ─── Data ────────────────────────────────────────────────────────────────────
// 新增活動：在這裡加一筆 UpcomingEvent 物件即可，不需碰 UI 元件。

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  /* ── 2026 歲末祝福 ── */
  {
    id: "year-end-blessing-2026",
    image: posterYearEndBlessing,
    imageAlt: "2026 慈濟安平聯絡處丙午年歲末祝福海報",
    imageFit: "contain",
    badge: { icon: Sparkles, text: "丙午年歲末祝福・兩天六場", color: "warm-amber" },
    title: "2026 丙午年歲末祝福",
    subtitle: "淨心第一為佛教，利他為上為眾生",
    description:
      "以清淨心傳承法脈，用慈悲行守護眾生！慈濟安平聯絡處誠摯邀請您闔府蒞臨，一起為全世界祈福。",
    meta: [
      { icon: Calendar, text: "2027/01/16（六）– 01/17（日）" },
      { icon: MapPin, text: "慈濟安平聯絡處（臺南市安平區國平路 211 號）" },
      { icon: Phone, text: "(06) 298-9111" },
    ],
    notices: [
      {
        type: "list",
        titleIcon: Clock,
        title: "1/16（六）場次",
        items: [
          "第一場 09:00–10:00｜安南（一）和氣",
          "第二場 11:00–12:00｜安南（二）和氣",
          "第三場 13:30–14:30｜安平和氣",
        ],
      },
      {
        type: "list",
        titleIcon: Clock,
        title: "1/17（日）場次",
        items: [
          "第一場 09:00–10:00｜市南和氣",
          "第二場 11:00–12:00｜市中和氣",
          "第三場 13:30–14:30｜北區和氣",
        ],
      },
    ],
    actions: [],
  },

  /* ── 吉羊新春元宵市集 ── */
  {
    id: "lantern-festival-market-2027",
    image: posterLanternMarket,
    imageAlt: "吉羊迎福・新春元宵市集海報",
    imageFit: "contain",
    badge: { icon: PartyPopper, text: "大愛共善・弘法利生", color: "sage" },
    title: "吉羊迎福・新春元宵市集",
    subtitle: "廣邀全家老小一起來走春同樂！",
    description:
      "多樣美味蔬食及特色小吃市集，當天現場備有豐富熱鬧的表演節目，由大愛電視台主持人譚艾珍與慈濟志工邱葳良現場主持，廣邀全家老小一起來走春同樂！",
    meta: [
      { icon: Calendar, text: "2027/02/21（日）09:00–13:00" },
      { icon: MapPin, text: "慈濟安平聯絡處（臺南市安平區國平路 211 號）" },
    ],
    notices: [
      {
        type: "list",
        titleIcon: Store,
        title: "市集亮點",
        items: [
          "多樣美味蔬食",
          "特色小吃市集",
          "現場豐富熱鬧的表演節目",
          "大愛電視台主持人譚艾珍 ＋ 慈濟志工邱葳良現場主持",
        ],
      },
    ],
    actions: [],
  },

  /* ── 以歌之名《未・央》原創歌曲發表會 ── */
  {
    id: "weiyang-concert-2027",
    image: posterWeiyangConcert,
    imageAlt: "以歌之名《未・央》2027 春季原創歌曲發表會海報",
    imageFit: "contain",
    badge: { icon: Music, text: "原創歌曲發表會", color: "warm-amber" },
    title: "未・央｜2027 春季原創歌曲發表會",
    subtitle: "我禮讚自己，也歌唱自己。—— 惠特曼《自我之歌》",
    description:
      "「以歌之名」2027 春季原創歌曲發表會，共兩場演出，其中 3/13 場次於慈濟安平靜思堂免費入場，歡迎蒞臨聆賞。主辦：以歌之名；協辦：臺南市政府文化局。",
    meta: [
      { icon: Calendar, text: "2027/03/06（六）、03/13（六）19:00–21:30" },
    ],
    notices: [
      {
        type: "list",
        titleIcon: MapPin,
        title: "演出場次",
        items: [
          "3/06（六）台江文化中心劇場｜票價 100 元・OPENTIX 售票・無劃位",
          "3/13（六）慈濟安平靜思堂｜免費入場",
        ],
      },
    ],
    actions: [
      {
        label: "3/06 場次購票",
        href: "https://www.opentix.life/event/2112027385764003841",
        variant: "warm",
        leadingIcon: Ticket,
        trailingIcon: ExternalLink,
      },
    ],
  },
];
