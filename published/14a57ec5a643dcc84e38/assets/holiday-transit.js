import {link} from '../../../published/b01814da7941011e5574/assets/ui.js';

const kyotoDate=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'});
const timetable='https://www.city.kyoto.lg.jp/kotsu/cmsfiles/contents/0000359/359731/nenmatudia.pdf#page=1';
const detour='https://www.city.kyoto.lg.jp/kotsu/page/0000360478.html';

export function holidayTransitNotice(date=new Date()){
  const day=kyotoDate.format(date);
  if(day<'2026-12-29'||day>='2027-01-04')return '';
  const changed=day>='2027-01-01';
  return '<aside id="holidayTransitNotice" class="small" aria-label="年末年始の交通案内">'+
    '<p><strong>年末年始の運行</strong>　市バスは12/29〜1/3に休日ダイヤ、地下鉄は12/30〜1/3に土曜・休日ダイヤ。このサイトの経路は通常時の試算です。'+
    link(timetable,'京都市の運行ダイヤ')+'</p>'+
    (changed?'<p><strong>上賀茂神社周辺</strong>　1/1〜3の各日9:30頃〜16:00頃、4・46号は上賀茂神社前を通らず上賀茂御薗橋に停車。北3号は上賀茂御薗橋を通りません。'+
    link(detour,'京都市の停留所変更')+'</p>':'')+'</aside>';
}
