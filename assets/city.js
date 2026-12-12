// 手描きの路線図。座標は案内用の図上位置。移動距離や緯度経度の計算には使わない。
export const xy={
  matsu:[726,94],
  kitayama:[538,94],
  kita:[406,171],
  kura:[406,236],
  ima:[406,308],
  maru:[406,410],
  oike:[406,494],
  shijo:[406,596],
  gojo:[406,666],
  kyoto:[406,746],
  nijo:[122,494],
  castle:[266,494],
  city:[578,478],
  sanjo:[702,508],
  east:[861,508],
  sai:[113,596],
  kawara:[574,596],
  demachi:[683,305],
  gion:[702,596],
  seven:[683,720],
};
function base(){
 let seed=3;const random=()=>((seed=seed*16807%2147483647)/2147483647);
 const path=(d,f,c='none',w=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+c+'" stroke-width="'+w+'"/>';
 let roads='';
 for(let x=-155;x<1200;){
   x+=10+random()*12;roads+='M'+x+' -300v1500';
 }
 for(let y=-200;y<1200;){
   y+=8+random()*14;roads+='M-180 '+y+'h1500';
 }
 const lines=['M-200 171H913l70 -46','M-100 307H1000','M-50 411H952','M-100 494H565L785 502H1080','M-100 596H1000','M-150 666H646L1050 700','M0 721H1050','M-50 95H921','M122 140V950','M178 85V950','M266 13V950','M327 49V950','M406 -100V1000','M485 162V920','M535 50V904','M578 227V755','M701 300V792','M849 221V714','M0 167L261 412','M0 98L400 536','M505 611L688 303','M522 903L681 722','M664 311L733 203L800 42'];
 let art='<rect x="-500" y="-300" width="2000" height="1500" fill="#f2efe6"/>';
 art+=path(roads,'none','#fcfbf8',2.4);
 for(let d of lines){art+=path(d,'none','#e6e2d7',7)+path(d,'none','#fffefa',5)}
 const hills=['M-600 525L-80 465 Q-64 238 44 203T215 107T327 56T498 3T600 -80H-600Z','M500 -400V-100Q524 28 642 15T839 100T896 246Q984 296 923 384T947 554T896 690T803 847L799 1200H1600V-400Z'];
 art+='<defs><pattern id="flora" width="26" height="23" patternUnits="userSpaceOnUse"><circle cx="3" cy="8" r="1.4" fill="#a4c599"/><circle cx="17" cy="19" r="1.9" fill="#b1ce9c"/></pattern></defs>';
 hills.forEach((d,i)=>{
  art+=path(d,'#dbe6cc')+path(d,'url(#flora)');
  for(let j=1;j<16;j++)art+='<g transform="translate('+(i?1:-1)*j*10+' '+(-j*6)+')">'+path(d,'none','#c3d7b7',1.4)+'</g>';
 });
 for(let [x,y,w,h] of [[428,320,85,78],[180,436,73,47],[464,110,58,43],[730,334,94,59],[754,110,62,44],[296,385,42,40],[783,427,60,45],[608,205,36,66],[272,681,67,32]]){
  art+='<g transform="translate('+x+' '+y+')"><rect width="'+w+'" height="'+h+'" rx="3" fill="#c9ddbf"/><rect width="'+w+'" height="'+h+'" rx="3" fill="url(#flora)"/>'+path('M0 7H'+w+'M9 0V'+h+'M'+(w-9)+' 0V'+h+'M0 '+(h-6)+'H'+w,'none','#f6f4d9',2)+'</g>';
 }
 const river='M366 -120Q404 37 463 80Q526 153 558 219Q574 257 641 305M866 -140C824 17 691 139 672 215Q664 265 641 305C617 371 644 500 643 571Q644 652 601 750L548 952';
 art+=path(river,'none','#d5e4c5',26)+path(river,'none','#9bd6e4',16)+path('M264 174L263 679L244 810','none','#b7e1ea',4);
 for(const [x,y] of [[474,95],[526,171],[642,307],[634,411],[641,495],[643,596],[632,666],[613,721]])art+=path('M'+(x-21)+' '+y+'h42','none','#fff',5);
 const jr='M-120 821L115 662L122 491L99 392L-10 355M-500 782L386 750L835 773L1622 828';
 art+=path(jr,'none','#a9abb1',6)+'<g stroke-dasharray="7 5">'+path(jr,'none','white',3)+'</g>';
 const places=[[472,364,'京都御苑'],[206,451,'二条城'],[781,373,'京都大学'],[803,140,'京都工芸繊維大学'],[465,287,'同志社大学'],[801,455,'岡崎公園'],[621,241,'下鴨神社'],[203,264,'北　区'],[803,236,'左京区'],[216,360,'上京区'],[209,562,'中京区'],[252,641,'下京区'],[814,655,'東山区']];
 art+='<g text-anchor="middle">'+places.map(([x,y,t],i)=>'<text x="'+x+'" y="'+y+'" font-size="'+(i<7?14:20)+'" font-weight="600" fill="'+(i<7?'#607459':'#aaaba2')+'">'+t+'</text>').join('')+
 '<g fill="#317b92" font-size="14" font-weight="600"><text transform="translate(664 381) rotate(90)">鴨　川</text><text transform="translate(582 204) rotate(58)">賀 茂 川</text><text transform="translate(734 173) rotate(-62)">高 野 川</text></g></g>';
 return art;
}
const rail=[
 ['M726 94H474Q406 94 406 167V917','#279365'],
 ['M-600 494H512Q536 494 551 484T616 480L679 504Q686 508 704 508H1700','#e05c37'],
 ['M-600 596H574','#833652'],
 ['M683 305V380Q683 422 696 459Q702 475 702 497V629Q702 667 683 720L624 886','#236f9a']
];
const railArt=rail.map(([d,c])=>'<path d="'+d+'" stroke="white" stroke-width="11" fill="none"/><path d="'+d+'" stroke="'+c+'" stroke-width="6.5" fill="none"/>').join('');
export const mapBody=base()+railArt;
