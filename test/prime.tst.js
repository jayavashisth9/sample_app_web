let isPrime=require('prime-number-check');
test('test 2 is prime', () => {
  expect(isPrime(2)).toBe(true);
});
test('test 4 is not prime', () => {
  expect(isPrime(4)).toBe(false);
});