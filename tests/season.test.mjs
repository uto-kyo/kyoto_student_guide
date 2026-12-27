import {test} from 'node:test';
import assert from 'node:assert/strict';
import {winterInKyoto} from '../assets/season.js';

test('the decorative season uses December, January and February in Japan time',()=>{
  const cases=[
    ['2026-11-30T14:59:59Z',false],['2026-11-30T15:00:00Z',true],
    ['2027-01-11T03:00:00Z',true],['2027-02-28T14:59:59Z',true],
    ['2027-02-28T15:00:00Z',false],['2027-07-01T00:00:00Z',false],
  ];
  for(const [iso,expected] of cases)assert.equal(winterInKyoto(new Date(iso)),expected,iso);
});
