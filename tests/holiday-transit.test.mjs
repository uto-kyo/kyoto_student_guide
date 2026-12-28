import test from 'node:test';
import assert from 'node:assert/strict';
import {holidayTransitNotice as notice} from '../assets/holiday-transit.js';

test('holiday notice follows Kyoto dates, not UTC or the browser time zone',()=>{
  const at=iso=>notice(new Date(iso));
  assert.equal(at('2026-12-28T14:59:59Z'),'');
  assert.match(at('2026-12-28T15:00:00Z'),/市バスは12\/29〜1\/3に休日ダイヤ/);
  assert.match(at('2026-12-29T15:00:00Z'),/地下鉄は12\/30〜1\/3に土曜・休日ダイヤ/);
  assert.doesNotMatch(at('2026-12-31T14:59:59Z'),/上賀茂神社前/);
  for(const stamp of ['2026-12-31T15:00:00Z','2027-01-01T15:00:00Z','2027-01-03T14:59:59Z']){
    const html=at(stamp);
    assert.equal(html.match(/id="holidayTransitNotice"/g)?.length,1);
    assert.match(html,/9:30頃〜16:00頃.*4・46号.*上賀茂神社前を通らず上賀茂御薗橋に停車.*北3号は上賀茂御薗橋を通りません/);
    assert.match(html,/nenmatudia\.pdf/);
    assert.match(html,/0000360478\.html/);
    assert.match(html,/通常時の試算/);
  }
  assert.equal(at('2027-01-03T15:00:00Z'),'');
  assert.equal(at('2027-12-30T12:00:00Z'),'');
});
