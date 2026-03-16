const task = (name: string, ms: number): Promise<void> =>
  new Promise((resolve) => {
    console.log(`${name} démarre`);
    setTimeout(() => {
      console.log(`${name} termine`);
      resolve();
    }, ms);
  });

await task("A", 0);
await Promise.all([
  task("B", 0),
  task("C", 0),
]);
await task("D", 0);

export { };

