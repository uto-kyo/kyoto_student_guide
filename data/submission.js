export const kinds={
  "route": "移動・節約の工夫／駅出口",
  "shop": "学割・格安店／料金変更",
  "crowd": "混雑状況／おすすめ時間帯",
  "fix": "既存情報の訂正"
};
export const prompts={
  "route": "出発・到着地点、通常経路と代替案、片道運賃、徒歩・待ち・乗換を含む時間、雨天時の注意",
  "shop": "店名・支店、商品、税込価格、曜日・時間、利用分数・人数、学生／一般、会員区分、追加料金、期限",
  "crowd": "曜日・時刻、場所・方向、行列や着席の様子、何分観察したか、天候や行事",
  "fix": "該当する駅・店・経路、現在の記載と訂正案、理由"
};
export function issue({area,kind,title,date,body,source}){
  const params=new URLSearchParams({template:kind+'.md',title:'['+kinds[kind]+'] '+title,
    body:['駅・場所　'+area,'確認日　'+date,'根拠　'+source,'',body,'','管理者確認待ち'].join('\n')});
  return 'https://github.com/uto-kyo/kyoto_student_guide/issues/new?'+params;
}
