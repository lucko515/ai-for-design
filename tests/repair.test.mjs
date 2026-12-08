import test from 'node:test';import assert from 'node:assert/strict';import '../data/catalog.js';await import(process.env.REPAIR_TARGET==='solution'?'../solutions/repair/logic.js':'../exercises/repair/logic.js');const R=globalThis.FirstDay,C=globalThis.FIRSTDAY_CATALOG;
test('kit above the budget cannot continue',()=>assert.equal(R.canProceed(['pro','monitor'],C,10),false));
test('connection failure preserves selected equipment',()=>assert.deepEqual(R.nextSelectionOnFailure(['pro','headset']),['pro','headset']));
test('valid kit still continues',()=>assert.equal(R.canProceed(['pro','headset'],C,10),true));
test('empty kit still blocked',()=>assert.equal(R.canProceed([],C,10),false));
