// 手描きの路線図。座標は案内用の図上位置。移動距離や緯度経度の計算には使わない。
export const xy={
  matsu:[726,94],
  kokusaikaikan:[830,77],
  kitayama:[538,94],
  kita:[406,171],
  kura:[406,236],
  ima:[406,308],
  maru:[406,410],
  'maru-seven':[170,410],
  oike:[406,494],
  shijo:[406,596],
  gojo:[406,666],
  kyoto:[406,746],
  'karasuma-kujo':[372,775],
  'karasuma-jujo':[285,796],
  kuinabashi:[188,802],
  'karasuma-takeda':[85,812],
  'uzumasa-tenjingawa':[53,494],
  'nishioji-oike':[149,494],
  nijo:[228,494],
  castle:[266,494],
  city:[578,478],
  sanjo:[702,508],
  east:[861,508],
  keage:[906,548],
  misasagi:[927,595],
  yamashina:[947,649],
  higashino:[947,701],
  nagitsuji:[947,752],
  ono:[947,803],
  sai:[113,596],
  kawara:[574,596],
  demachi:[683,305],
  'ipponmatsu-bus':[620,190],
  'fuidai-bus':[638,365],
  'kojin-bus':[638,405],
  gion:[702,596],
  'kiyomizu-gojo':[726,664],
  seven:[683,720],
  mototanaka:[746,255],
  chayama:[795,215],
  ichijoji:[842,168],
  'sendo-bus':[188,109],
  'daikoku-bus':[812,109],
  shugakuin:[882,120],
  takaragaike:[940,92],
  hachiman:[920,42],
  iwakura:[819,32],
  kino:[726,27],
  seika:[616,25],
};
// 実在する道路・河川の方向だけを示す。駅周辺地図とは別の模式図。
function base(){
 const streets=[[94,'北山通'],[171,'北大路通'],[308,'今出川通'],[410,'丸太町通'],[494,'御池通'],[596,'四条通'],[666,'五条通']];
 const river='M366 -120Q404 37 463 80Q526 153 558 219Q574 257 641 305M866 -140C824 17 691 139 672 215Q664 265 641 305C617 371 644 500 643 571Q644 652 601 750L548 952';
 const labels=[[488,365,'京都御苑'],[221,443,'二条城'],[805,347,'京都大学'],[748,156,'京都工芸繊維大学'],[486,284,'同志社大学'],[796,444,'岡崎公園'],[613,248,'下鴨神社']];
 return '<g fill="none"><path d="'+river+'" stroke="#aacfd8" stroke-width="17"/>'+
   '<path d="M406 171V740 M264 149V758 M574 306V690" stroke="#ddd9cb" stroke-width="4"/></g>'+
   streets.map(([y,name])=>'<path d="M0 '+y+'H1000" stroke="#fffdf9" stroke-width="7"/><text x="45" y="'+(y-12)+'" fill="#686a68" font-size="15" class="street-tag">'+name+'</text>').join('')+
   '<g class="districts" fill="#466155" font-weight="600" font-size="17" text-anchor="middle">'+labels.map(([x,y,n])=>'<text x="'+x+'" y="'+y+'">'+n+'</text>').join('')+
   '<text fill="#2a667d" transform="translate(660 382) rotate(90)">鴨　川</text></g>';
}
const rail=[
 ['M830 77L726 94H474Q406 94 406 167V746L372 775L285 796L188 802L85 812','#279365'],
 ['M-600 494H512Q536 494 551 484T616 480L679 504Q686 508 704 508H861L906 548L927 595L947 649V860','#e05c37'],
 ['M-600 596H574','#833652'],
 ['M683 305V380Q683 422 696 459Q702 475 702 497V629Q702 667 683 720L624 886','#236f9a'],
 ['M683 305L746 255L795 215L842 168L882 120L940 92L920 42L819 32L726 27L616 25','#5b7c2d']
];
export const railway=Object.fromEntries(rail.map(([d],i)=>[['K','T','H','E','R'][i],d]));
const railArt=rail.map(([d,c],i)=>'<path d="'+d+'" stroke="white" stroke-width="11" fill="none"/><path d="'+d+'" data-railway="'+['K','T','H','E','R'][i]+'" stroke="'+c+'" stroke-width="6.5" fill="none"/>').join('');
export const mapBody=base()+railArt;
