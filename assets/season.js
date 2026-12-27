const japanMonth=new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',month:'numeric'});
export function winterInKyoto(date=new Date()){
  return [12,1,2].includes(Number(japanMonth.format(date)));
}

export function addWinterMark(wordmark,date=new Date()){
  if(!wordmark||!winterInKyoto(date)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const key='kyoto.guide.winterMark.v1';
  try{
    if(sessionStorage.getItem(key))return;
    sessionStorage.setItem(key,'1');
  }catch{}
  const snow=document.createElement('span');
  snow.className='brand-snow';
  snow.setAttribute('aria-hidden','true');
  for(let i=0;i<4;i++)snow.append(document.createElement('i'));
  wordmark.append(snow);
  setTimeout(()=>snow.remove(),3400);
}
