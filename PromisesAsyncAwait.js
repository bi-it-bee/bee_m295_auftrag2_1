async function simulateDelay(ms) {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

async function addAfterDelay(a, b, ms) {
  await simulateDelay(ms);
  const result = a + b;
  console.log('Das Ergebnis ist:', result);
}

addAfterDelay(3, 7, 2000);