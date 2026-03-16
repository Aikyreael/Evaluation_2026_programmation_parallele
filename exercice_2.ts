const sumRange = (start: number, end: number): Promise<number> =>
  new Promise(resolve => {

    let sum = 0;
    for (let i = start; i <= end; i++) {
      sum += i
      console.log(sum);
    }
    resolve(sum);

  });

const [sum1, sum2, sum3] = await Promise.all([
  sumRange(1, 100),
  sumRange(101, 200),
  sumRange(201, 300),
]);

console.log(`Tâche 1 (1-100) : ${sum1}`);
console.log(`Tâche 2 (101-200) : ${sum2}`);
console.log(`Tâche 3 (201-300) : ${sum3}`);
console.log(`Somme totale (1-300) : ${sum1 + sum2 + sum3}`);

export { };

