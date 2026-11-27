const test = require('node:test');
const assert = require('node:assert/strict');

const {
    calculateAmount,
    calculateTotal,
    calculateFinalPayable
} = require('../business-logic');

test('TC01 Product Amount', () => {
    assert.equal(
        calculateAmount(120,2),
        240
    );
});

test('TC02 Cart Total', () => {
    assert.equal(
        calculateTotal([240,60,120]),
        420
    );
});

test('TC03 Empty Cart', () => {
    assert.equal(
        calculateTotal([]),
        0
    );
});

test('TC04 Discount Calculation', () => {
    assert.equal(
        calculateFinalPayable(600),
        540
    );
});