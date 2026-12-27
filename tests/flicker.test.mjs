import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const mapSrc = readFileSync(new URL('../assets/map.js', import.meta.url), 'utf8');
const streetsSrc = readFileSync(new URL('../assets/streets.js', import.meta.url), 'utf8');

test('地図オーバーレイは毎フレーム全破棄せず差分更新と配置記憶を使う', () => {
  assert.ok(!mapSrc.includes("$('overlay').innerHTML="), 'overlay innerHTML full wipe must be removed');
  assert.match(mapSrc, /const pinChoice=new Map\(\)/);
  assert.match(mapSrc, /const visiblePins=new Set\(\)/);
  assert.match(mapSrc, /const pinEls=new Map\(\)/);
  assert.match(mapSrc, /const roadEls=new Map\(\)/);
  assert.match(mapSrc, /const pad=wasVisible\?-12:4/);
});

test('モバイルの微細な高さ変動で地図位置を強制リセットしない', () => {
  assert.match(mapSrc, /sameMobileWidth=mobileMap\(\)&&lastCanvasW>0&&w===lastCanvasW/);
  assert.match(mapSrc, /map\.invalidateSize\(\{pan:false\}\);redraw\(\);\s*\}else if\(!street\)setPaperInsets\(true\);\s*return;/);
});

test('背景地図セルキャッシュは境界往復での再読込ちらつきを防ぐ上限を持つ', () => {
  const m = streetsSrc.match(/cells\.size<=(\d+)/);
  assert.ok(m && Number(m[1]) >= 24, 'cell cache limit should be >= 24');
});
