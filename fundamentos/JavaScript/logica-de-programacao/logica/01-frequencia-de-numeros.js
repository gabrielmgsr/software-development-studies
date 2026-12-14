const numeros = [4, 2, 4, 7, 2, 4];

let contagemN = {};

for (const num of numeros) {
  if(contagemN[num]) {
    contagemN[num] += 1;
  } else{
    contagemN[num] = 1;
  }
}

console.log(contagemN);

  for (const numeros in contagemN) {
    console.log(`${numeros} aparece ${contagemN[numeros]} vez(es)`)
  }