function double(value, callback) {
  callback(value * 2);
}

double(5, (result) => {
  console.log('Das Ergebnis ist:', result);
});