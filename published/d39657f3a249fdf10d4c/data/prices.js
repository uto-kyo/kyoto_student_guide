import {newPrices,mallUdon} from '../../../published/908544a0e14824213289/data/food-03.js';
// 同一支店で出典・確認日・提供条件を共有する一食例。先頭の通常商品を既存の比較用に展開する。
function menu(items){
  const {unit,regular,surcharge}=items[0];
  return {items,unit,regular,price:regular,surcharge,meal:true};
}
const doria={genre:'洋食',amount:320,minimum:true,source:'https://www.saizeriya.co.jp/menu-popular/2101/'};

export const prices = {
  "ortus": {
    "price": null,
    "regular": null,
    "unit": "食事",
    "conditions": "通常期 月〜金 10:45〜20:00。利用条件・メニュー価格は現地確認。",
    "notes": "学生の日常利用向け。価格調査を募集。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録"
  },
  "kitshop": {
    "price": null,
    "regular": null,
    "discount": 10,
    "unit": "対象の雑誌・文庫新書",
    "conditions": "生協組合員は雑誌・文庫新書10%引き、その他書籍5%引き。",
    "notes": "学割ではなく組合員割引。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録"
  },
  "saiz-kita": {
    "price": null,
    "regular": null,
    "unit": "ミラノ風ドリア",
    "reference": doria,
    "conditions": "店舗によって異なる最低価格のため予算検索の対象外。",
    "notes": "学割ではない。店舗実価格の調査対象。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録",
    "group": "saiz"
  },
  "demachiza": {
    "price": 1000,
    "regular": 2000,
    "unit": "映画1回",
    "conditions": "25歳以下・身分証提示。作品・イベントにより料金変動。",
    "notes": "学生に限らない年齢割引。",
    "surcharge": 0,
    "checked": "2026-12-13",
    "basis": "公式料金表"
  },
  "saiz-hyaku": {
    "price": null,
    "regular": null,
    "unit": "ミラノ風ドリア",
    "reference": doria,
    "conditions": "店舗によって異なる最低価格のため予算検索の対象外。",
    "notes": "学割ではない。店舗実価格の調査対象。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録",
    "group": "saiz"
  },
  "cinema": {
    "price": 1100,
    "regular": 2000,
    "unit": "映画1回",
    "conditions": "大学生・専門学生、要証明書。特別上映は別料金の場合あり。",
    "notes": "独立系映画館。上映作品を確認。",
    "surcharge": 0,
    "checked": "2026-12-13",
    "basis": "公式料金表"
  },
  "saiz-shijo": {
    "price": null,
    "regular": null,
    "unit": "ミラノ風ドリア",
    "reference": doria,
    "conditions": "店舗によって異なる最低価格のため予算検索の対象外。",
    "notes": "学割ではない。店舗実価格の調査対象。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録",
    "group": "saiz"
  },
  "jankara-kawa": {
    "price": 160,
    "regular": 320,
    "member": 130,
    "unit": "昼30分／1人",
    "validFrom": "2026-12-14",
    "validUntil": "2026-12-17",
    "window": {"days":[1,2,3,4],"opens":660,"closes":1140,"duration":30},
    "conditions": "比較対象は2026/12/14〜17（月〜木）の11〜19時・2名利用・学生非会員。学生証を求められる場合あり。",
    "notes": "年末年始・金土日祝前・1名利用は別料金。",
    "surcharge": 0,
    "checked": "2026-12-13",
    "basis": "公式料金表",
    "group": "jankara"
  },
  "saiz-kawa": {
    "price": null,
    "regular": null,
    "unit": "ミラノ風ドリア",
    "reference": doria,
    "conditions": "店舗によって異なる最低価格のため予算検索の対象外。",
    "notes": "学割ではない。店舗実価格の調査対象。",
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "初期版の掲載記録",
    "group": "saiz"
  },
  "jankara-kyoto": {
    "price": 230,
    "regular": 370,
    "member": 220,
    "unit": "昼30分／1人",
    "validFrom": "2026-12-14",
    "validUntil": "2026-12-17",
    "window": {"days":[1,2,3,4],"opens":660,"closes":1140,"duration":30},
    "conditions": "比較対象は2026/12/14〜17（月〜木）の11〜19時・2名利用・学生非会員。学生証を求められる場合あり。",
    "notes": "年末年始・金土日祝前・1名利用は別料金。",
    "surcharge": 0,
    "checked": "2026-12-13",
    "basis": "公式料金表",
    "group": "jankara"
  },
  "tjoy": {
    "price": 1600,
    "regular": 2200,
    "unit": "映画1回",
    "conditions": "大学生・専門学校生、学生証確認の場合あり。特別上映・追加料金は別。",
    "notes": "上映作品や設備に合わせて選択。",
    "surcharge": 0,
    "checked": "2026-12-13",
    "basis": "公式料金表"
  },
  "study": {
    "price": null,
    "regular": null,
    "unit": "学習室",
    "surcharge": null,
    "conditions": "自主研究用の学習室。利用前に開室日を確認。",
    "checked": "2026-12-13",
    "basis": "公式利用案内"
  },
  "parking": {
    "price": 150,
    "regular": 150,
    "unit": "自転車1日",
    "surcharge": 0,
    "conditions": "自転車の一時預かり。学割なし。",
    "checked": "2026-12-13",
    "basis": "京都市サイクルサイト"
  },
  "bookoff": {
    "price": null,
    "regular": null,
    "unit": "古本",
    "conditions": "在庫・価格は店頭で確認。",
    "checked": "2026-12-13",
    "surcharge": null,
    "basis": "公式施設案内"
  },
  "life-matsu": {
    "price": null,
    "regular": null,
    "unit": "食品",
    "conditions": "日別の特売は店舗チラシで確認。年末年始は休業・時間変更あり。",
    "checked": "2026-12-13",
    "surcharge": null,
    "basis": "公式施設案内"
  },
  "life": {
    "price": null,
    "regular": null,
    "unit": "食品",
    "conditions": "日別の特売は店舗チラシで確認。",
    "checked": "2026-12-13",
    "surcharge": null,
    "basis": "公式施設案内"
  },
  "pronto": {
    "price": null,
    "regular": null,
    "unit": "飲み物",
    "conditions": "18時からは別業態に切替。",
    "checked": "2026-12-13",
    "surcharge": null,
    "basis": "公式施設案内"
  },
  "garden": {
    "price": null,
    "regular": null,
    "unit": "休憩",
    "conditions": "一般開放の休憩場所。開放日・利用マナーを事前に確認。",
    "checked": "2026-12-13",
    "surcharge": null,
    "basis": "公式施設案内"
  },
  "food-ars": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "大学・生協案内",
    "perks": [],
    "unit": "とんかつ・丼",
    "conditions": "学外者の利用条件と休講期間の営業は大学へ確認。"
  },
  "food-veritas": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "大学・生協案内",
    "perks": [],
    "unit": "ラーメン",
    "conditions": "学外者の利用条件と休講期間の営業は大学へ確認。"
  },
  "food-yushoku-kita": {
    ...menu([
      {"key":"japanese","unit":"和風腹八分目弁当","regular":756,"student":null,"surcharge":0},
      {"key":"western","unit":"洋風腹八分目弁当","regular":756,"student":null,"surcharge":0}
    ]),
    "checked": "2026-12-13",
    "basis": "支店公式メニュー・税込",
    "perks": [],
    "conditions": "北山店の持ち帰り弁当1個。丼は別料金。",
    "priceSource": "https://yushokutei.jp/kitayama/"
  },
  "food-capcap": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "大学・生協案内",
    "perks": [],
    "unit": "主菜・小鉢",
    "conditions": "学外者の利用条件と休講期間の営業は大学へ確認。"
  },
  "food-shin-kita": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [],
    "unit": "パン・モーニング",
    "conditions": "パン単品とセット、店内と持ち帰りの価格差は未確認。"
  },
  "food-nakau-kita": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [],
    "unit": "親子丼 並盛",
    "conditions": "通常メニューの参考額。支店の販売価格と深夜の加算は注文前に確認。",
    "reference": {
      "genre": "丼",
      "amount": 480,
      "source": "https://www.nakau.co.jp/jp/menu/category/1.html"
    }
  },
  "food-nakau-kyoto": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [],
    "unit": "親子丼 並盛",
    "conditions": "通常メニューの参考額。支店の販売価格と深夜の加算は注文前に確認。",
    "reference": {
      "genre": "丼",
      "amount": 480,
      "source": "https://www.nakau.co.jp/jp/menu/category/1.html"
    }
  },
  "food-kairiki-kita": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "ラーメンと定食",
    "conditions": "中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。京都市内店舗向け告知。定食の総額は未確認。",
    "benefitSource": "https://www.kairikiya.co.jp/news/7070",
    "distribution": [
      "2026-10-01",
      "2027-03-31"
    ]
  },
  "food-kairiki-muromachi": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "ラーメンと定食",
    "conditions": "中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。京都市内店舗向け告知。定食の総額は未確認。",
    "benefitSource": "https://www.kairikiya.co.jp/news/7070",
    "distribution": [
      "2026-10-01",
      "2027-03-31"
    ]
  },
  "food-kairiki-sanjo": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "ラーメンと定食",
    "conditions": "中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。京都市内店舗向け告知。定食の総額は未確認。",
    "benefitSource": "https://www.kairikiya.co.jp/news/7070",
    "distribution": [
      "2026-10-01",
      "2027-03-31"
    ]
  },
  "food-kairiki-kyoto": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "ラーメンと定食",
    "conditions": "中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。京都市内店舗向け告知。定食の総額は未確認。",
    "benefitSource": "https://www.kairikiya.co.jp/news/7070",
    "distribution": [
      "2026-10-01",
      "2027-03-31"
    ]
  },
  "food-kairiki-nijo": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "ラーメンと定食",
    "conditions": "中学生以上の学生本人が学生証でカードを取得。店内で提示すると定食150円引き。ラーメン10杯分のスタンプで次回京都背脂醤油ラーメン1杯無料。京都市内店舗向け告知。定食の総額は未確認。",
    "benefitSource": "https://www.kairikiya.co.jp/news/7070",
    "distribution": [
      "2026-10-01",
      "2027-03-31"
    ]
  },
  "food-ryoshin": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "大学・生協案内",
    "perks": [],
    "unit": "定食・丼",
    "conditions": "学外者の利用条件と休講期間の営業は大学へ確認。"
  },
  "food-vera": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "大学公式案内",
    "perks": [
      "大学限定"
    ],
    "unit": "週替わりの昼食支援",
    "conditions": "同志社女子大学の在学生のみ。学生証必須。期間内の営業日に対象商品が週替わり。対象日・献立は学内掲示を確認。",
    "benefitSource": "https://www.dwc.doshisha.ac.jp/current/news/3-1",
    "benefitPeriod": [
      "2026-12-07",
      "2026-12-24"
    ]
  },
  "food-yayoi-ima": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "おかわり"
    ],
    "unit": "しょうが焼定食",
    "conditions": "定食は白米おかわり自由。もち麦ごはんの追加料金は別。おかわりは白米。支店での提供条件は要確認。",
    "benefitSource": "https://www.yayoiken.com/menu_list/view/8/672",
    "reference": {
      "genre": "定食",
      "amount": 890,
      "source": "https://www.yayoiken.com/menu_list/view/8/672"
    }
  },
  "food-hilite": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [],
    "unit": "チキンカツ・唐揚げ定食",
    "conditions": "百万遍の本店。配達料金と区別し、店内の定食価格を調査中。"
  },
  "food-haikara": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "食べログ・店舗掲載",
    "perks": [],
    "unit": "ハイカラカレー定食",
    "conditions": "店内の最新価格と提供条件は要確認。過去の掲載額は比較に使いません。",
    "historical": {
      "amount": 800,
      "source": "https://tabelog.com/kyoto/A2601/A260302/26039932/dtlmenu/",
      "asOf": "2026-02-21"
    }
  },
  "food-matsuya-hyaku": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "おかわり",
      "大盛無料"
    ],
    "unit": "牛めし 並盛",
    "conditions": "店内の定食・朝定食はご飯おかわり無料。持ち帰りの定食はライス大盛または特盛無料。牛めしは対象外。22時〜翌5時は深夜料金約7%を加算。",
    "benefitSource": "https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000000469",
    "reference": {
      "genre": "丼",
      "amount": 480,
      "source": "https://www.matsuyafoods.co.jp/matsuya/menu/gyumeshi/gyumeshi_hp_261013.html"
    }
  },
  "food-matsuya-shijo": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "おかわり",
      "大盛無料"
    ],
    "unit": "牛めし 並盛",
    "conditions": "店内の定食・朝定食はご飯おかわり無料。持ち帰りの定食はライス大盛または特盛無料。牛めしは対象外。22時〜翌5時は深夜料金約7%を加算。",
    "benefitSource": "https://pkg.navitime.co.jp/matsuyafoods/spot/detail?code=0000001925",
    "reference": {
      "genre": "丼",
      "amount": 480,
      "source": "https://www.matsuyafoods.co.jp/matsuya/menu/gyumeshi/gyumeshi_hp_261013.html"
    }
  },
  "food-asahi-shijo": {
    ...menu([
      {"key":"vegetable-small","unit":"肉なし（野菜入）ラーメン 小","regular":780,"student":null,"surcharge":0},
      {"key":"standard","unit":"ラーメン","regular":980,"student":null,"surcharge":0},
      {"key":"student","unit":"学割ラーメン","regular":null,"student":830,"surcharge":0,"eligibility":"学生限定。対象学年・学生証・量の差は未確認。"}
    ]),
    "checked": "2026-12-13",
    "basis": "支店公式メニュー・税込",
    "perks": [
      "学割"
    ],
    "conditions": "店内1杯。学割ラーメンは別商品で、通常ラーメンとの差額は割引として扱いません。",
    "priceSource": "https://www.honke-daiichiasahi.com/shop.html",
    "benefitSource": "https://www.honke-daiichiasahi.com/shop.html",
    "group": "asahi"
  },
  "food-asahi-kyoto": {
    ...menu([
      {"key":"vegetable-small","unit":"肉なし（野菜入）ラーメン 小","regular":780,"student":null,"surcharge":0},
      {"key":"standard","unit":"ラーメン","regular":980,"student":null,"surcharge":0},
      {"key":"student","unit":"学割ラーメン","regular":null,"student":830,"surcharge":0,"eligibility":"学生限定。対象学年・学生証・量の差は未確認。"}
    ]),
    "checked": "2026-12-13",
    "basis": "支店公式メニュー・税込",
    "perks": [
      "学割"
    ],
    "conditions": "店内1杯。学割ラーメンは別商品で、通常ラーメンとの差額は割引として扱いません。",
    "priceSource": "https://www.honke-daiichiasahi.com/shop.html",
    "benefitSource": "https://www.honke-daiichiasahi.com/shop.html",
    "group": "asahi"
  },
  "food-shin-oike": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [],
    "unit": "パン・モーニング",
    "conditions": "パン単品とセット、店内と持ち帰りの価格差は未確認。"
  },
  "food-tajima-donki": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "豚しゃぶ・豚すき焼き",
    "conditions": "学割コースは税込1人3,168円。学生2名以上、グループ同一プラン、90分、ソフトドリンクバー込み。予約期限は当日17時。学生証を持参し、提供枠を予約時に確認。1人利用の試算は対象外。",
    "benefitSource": "https://tajimaya-donkikawaramachi.manzo.club/student-discount-course/"
  },
  "food-tajima-shijo": {
    "price": null,
    "regular": null,
    "surcharge": null,
    "checked": "2026-12-13",
    "basis": "店舗公式案内",
    "perks": [
      "学割"
    ],
    "unit": "豚しゃぶ・豚すき焼き",
    "conditions": "学割コースは税込1人3,168円。学生2名以上、グループ同一プラン、90分、ソフトドリンクバー込み。予約期限は当日17時。学生証を持参し、提供枠を予約時に確認。1人利用の試算は対象外。",
    "benefitSource": "https://tajimaya-shijokawaramachi.manzo.club/student-discount-course/"
  },
  "food-marugame-kyoto": {
    ...mallUdon,
    "checked": "2026-12-13",
    "basis": "支店公式メニュー・税込",
    "perks": [
      "大盛無料",
      "施設優待"
    ],
    "conditions": "店内1杯。持ち帰りの容器代は含みません。",
    "priceSource": "https://stores.marugame.com/110452",
    "benefitSource": "https://kyoto.aeonmall.jp/gourmet/9c310933-5ec6-4533-859f-5dd699250849"
  },
  ...newPrices
};
export const terms = {
  marugame:{product:'丸亀製麺・同じ並サイズを比較',day:'通常営業の平日',slot:'12時',duration:'店内1杯',party:'1人',period:'通常料金・増量なし',kinds:{price:'通常・非会員'}},
  hotto:{product:'ほっともっと・同じ弁当を比較',day:'通常営業の平日',slot:'12時',duration:'店舗受取1個',party:'1人',period:'通常量・配達なし',kinds:{price:'通常・非会員'}},
  asahi: {product:'本家第一旭・同じ商品を店内で比較',day:'通常営業の平日（木曜除く）',slot:'12時',duration:'1杯',party:'1人',period:'通常料金・学割商品は別',kinds:{price:'通常・非会員'}},
  jankara: {product:'カラオケ・室料1人分',day:'通常平日（月〜木）',slot:'11〜19時',duration:'30分',party:'2人で利用',period:'2026/12/14〜17の掲載例',kinds:{price:'学生・非会員',member:'学生・会員',regular:'一般・非会員'}},
  saiz: {product:'ミラノ風ドリア',day:'平日',slot:'12時',duration:'1食',party:'1人',period:'通常料金を調査中',kinds:{price:'通常・非会員'}}
};
