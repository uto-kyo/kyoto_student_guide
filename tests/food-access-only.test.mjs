import test from 'node:test';
import assert from 'node:assert/strict';
import {foodOnlyAreas} from '../data/food-areas.js';
import {byId} from '../data/stations.js';
import {routes} from '../data/routes.js';
import {places} from '../data/places.js';
import {foodAreaLabel,foodContext,hasFareAnchor,comparisonNote} from '../assets/food-transit.js';
import {fareChoices,total} from '../assets/model.js';
import {matches} from '../assets/food.js';

test('Food-only areas are searchable without inventing a trip fare or changing station context',()=>{
  const any=places.find(p=>p.category==='食事');
  const food={...any,id:'food-access-only-test',area:'foodarea-fukakusa',meal:true,price:680,surcharge:0};
  assert.equal(hasFareAnchor(food),false);
  assert.equal(foodContext(food,'matsu'),'matsu');
  assert.equal(foodAreaLabel(food.area),'深草・藤森');
  assert.match(comparisonNote(food),/経路検索・往復運賃は未登録/);
  assert.ok(matches(food,{scope:'all',find:'藤森'},'matsu'));
  assert.equal(matches(food,{scope:'nearby',find:'藤森'},'matsu'),false);
  assert.deepEqual(fareChoices(food.area),[]);
  assert.equal(total(food,fareChoices(food.area)[0]),null);
  assert.equal(fareChoices('matsu')[0].round,0);
  assert.equal(hasFareAnchor(any),true);
  assert.equal(foodContext(any,'matsu'),any.area);
  for(const area of Object.keys(foodOnlyAreas)){
    assert.ok(!Object.hasOwn(byId,area));
    assert.ok(!routes.some(r=>r.path.includes(area)));
  }
});
