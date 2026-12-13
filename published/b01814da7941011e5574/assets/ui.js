const icons={
 map:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 users:'M14 20v-2a6 5 0 0 0-12 0v2M12 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M16 4q6 3 0 7m1 3q5 1 5 6',
 wallet:'M20 7H5a2 2 0 0 1 0-4h13v4M3 5v13q0 2 2 2h15V7m1 4h-6v5h6z',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',close:'M5 5l14 14M5 19L19 5',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',right:'M9 6l6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
 train:'M5 14V6q0-3 3-3h8q3 0 3 3v8q0 3-3 3H8q-3 0-3-3zM5 11h14M12 4v7M8 14h.1M16 14h.1M8 17l-3 4m11-4 3 4M7 20h10',
 walk:'M15 4a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 1 1 15 4M5 12l2-4 5-1 4 5h4M12 7l-2 7 5 3 1 5m-6-8-2 5-4 2',
 bus:'M4 17V6q0-3 3-3h10q3 0 3 3v11H4zM4 7h16M4 13h16m-13 4v3m10-3v3m-10-5h1m8 0h1',
 pin:'M20 10q0 5-8 12Q4 15 4 10a8 8 0 0 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 filter:'M3 7h4m4 0h10M7 5h4v4H7zM3 17h10m4 0h4m-8-2h4v4h-4z',
 bike:'M9 16a4 4 0 1 1-8 0 4 4 0 1 1 8 0m14 0a4 4 0 1 1-8 0 4 4 0 1 1 8 0M5 16l5-8h6l-5 8H5m6 0L7 5H5m14 11L15 4h3',
};
export const icon=k=>`<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
export const $=id=>document.getElementById(id);
export const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
export const link=(url,label)=>`<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(label)} ↗</a>`;
export const select=(id,title,values,current)=>`<label>${title}<select id="${id}">${Object.entries(values).map(([v,k])=>`<option value="${esc(v)}" ${current===v?'selected':''}>${esc(k)}</option>`).join('')}</select></label>`;
