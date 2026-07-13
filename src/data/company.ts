// ============================================================
// 株式会社北星グループ サイト掲載情報
// このファイルを書き換えるだけでサイト全体に反映されます。
// 「●」が入っている箇所は仮の値です。正式な情報に差し替えてください。
// ============================================================

export const company = {
  // 正式名称(会社概要の表でのみ使用)
  name: '株式会社北星グループ',
  // 通称(ヘッダー・フッター・本文など、それ以外の場所で使用)
  nameShort: '北星グループ',
  nameEn: 'Hokusei Group Co., Ltd.',
  tagline: '函館の暮らしと資産を、次の世代へ。',
  description:
    '北星グループは、北海道函館市を拠点に不動産の保有・賃貸・管理を行う会社です。地域に根ざした誠実な運営を大切にしています。',

  // ---- 会社概要(登記簿より。メール・電話は未回収のため●) ----
  representative: '代表取締役 今津 遼也',
  address: '北海道函館市昭和町12番地11',
  established: '2021年（令和3年）10月',
  capital: '3,809万4,688円',
  business: [
    '不動産の保有・賃貸・管理',
    '海外不動産の販売・仲介',
    '宿泊事業(旅館・民泊)',
    '関連事業への投資',
  ],

  // ---- 連絡先(電話は未回収のため●) ----
  email: 'hokusei.group.ceo@gmail.com',
  tel: '●●●-●●●-●●●●',
}

// トップの切り替わる背景写真(上から順にループ)
export const heroImages = [
  '/images/villa-hero.jpg',
  '/images/hakodate-bay.jpg',
  '/images/bedroom.jpg',
]

// 展開エリア(グローバル・リーチ表示用)
export const locations = [
  { ja: '函館', en: 'HAKODATE' },
  { ja: 'ドバイ', en: 'DUBAI' },
  { ja: 'インドネシア', en: 'INDONESIA' },
  { ja: 'ハワイ', en: 'HAWAII' },
]

// 全画面ショーケース(私たちが目指す滞在・住まいのイメージ)
export const showcase = [
  {
    en: 'THE VIEW',
    title: '函館の光を、独り占めする。',
    body: '街と海の灯りを見下ろす、特等席のような住まいと滞在を。',
    image: '/images/view-living.jpg',
  },
  {
    en: 'THE NORTH STAR',
    title: '北の星とともに。',
    body: '社名の由来である北極星、そして星の街・函館。私たちの原点です。',
    image: '/images/star-fort.jpg',
  },
  {
    en: 'THE RETREAT',
    title: '湯とともに、ほどける時間。',
    body: '夜景を望む湯浴み。函館ならではの滞在体験をかたちにしていきます。',
    image: '/images/onsen.jpg',
  },
]

export const services = [
  {
    title: '不動産賃貸・管理',
    body: '函館市内に保有する物件の賃貸・管理を行っています。入居者の方が安心して長く住み続けられる住環境づくりを第一に考えています。',
    icon: 'building',
    image: '/images/house-night.jpg',
  },
  {
    title: '海外不動産',
    body: 'ドバイ・インドネシア・ハワイをはじめ、海外不動産の販売・仲介を行っています。国内外のネットワークを活かし、幅広い選択肢をご提案します。',
    icon: 'globe',
    image: '/images/overseas.jpg',
  },
  {
    title: '宿泊事業',
    body: '函館の魅力を活かした宿泊事業に取り組んでいます。旅館・民泊などを通じて、地域を訪れる方々に新しい滞在体験をお届けします。',
    icon: 'inn',
    image: '/images/sauna.jpg',
  },
  {
    title: 'パートナーシップ',
    body: '地域の事業者・専門家との協業を歓迎しています。函館の不動産・観光を一緒に盛り上げていく仲間を探しています。',
    icon: 'handshake',
    image: '/images/office-hokusei.jpg',
  },
]

// 物件情報：住所・価格・棟数などの特定情報は載せず、イメージ写真のみ掲載する方針。
// (実在物件の特定につながる情報を出す場合は、事前に掲載範囲を確認すること)
export const properties = [
  {
    name: '戸建て住宅',
    caption: '暮らしのイメージ',
    note: '函館を中心に、戸建て住宅の保有・賃貸・管理を行っています。詳細は個別にご案内します。',
    image: '/images/house-day.jpg',
  },
  {
    name: '室内・眺望',
    caption: '住まいのイメージ',
    note: '落ち着いた住環境と眺望を大切にした住まいづくりを心がけています。',
    image: '/images/interior.jpg',
  },
  {
    name: 'ヴィラ・滞在',
    caption: '滞在のイメージ',
    note: '函館の景色に溶け込む、上質な滞在のかたちを描いています。',
    image: '/images/villa-day.jpg',
  },
]
