export const kinds={
  "exit":"出口番号・おすすめ出口・訂正",
  "landmark":"建物・目印",
  "walk":"徒歩経路・実測時間・地下通路",
  "route": "移動・節約の工夫／駅出口",
  "shop": "学割・格安店／料金変更",
  "crowd": "混雑状況／おすすめ時間帯",
  "fix": "既存情報の訂正"
};
export const prompts={
  "exit":"駅、事業者、出口番号、接続道路と方角、階段やエレベーター、訂正の根拠",
  "landmark":"駅、名称、道路のどちら側か、見える出口や交差点、地図リンク",
  "walk":"起終点の出口番号、通りと曲がる交差点、信号待ちを含む実測時間、天候、混雑回避・地下道の利用時間",
  "route": "出発・到着地点、通常経路と代替案、片道運賃、徒歩・待ち・乗換を含む時間、雨天時の注意",
  "shop": "店名・支店、商品と量、税込額、店内／持ち帰り、曜日・時間、学生／会員条件、追加料金、増量・おかわり、期限。根拠には店のSNSと投稿日、店頭メニューの確認日などを記入",
  "crowd": "曜日・時刻、場所・方向、行列や着席の様子、何分観察したか、天候や行事",
  "fix": "該当する駅・店・経路、現在の記載と訂正案、理由"
};
export function issue({area,kind,title,date,body,source}){
  const params=new URLSearchParams({template:kind+'.md',title:'['+kinds[kind]+'] '+title,
    body:['駅・場所　'+area,'確認日　'+date,'根拠　'+source,'',body,'','管理者確認待ち'].join('\n')});
  return 'https://github.com/uto-kyo/kyoto_student_guide/issues/new?'+params;
}
