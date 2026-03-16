const task = (name: string, ms: number): Promise<void> =>
  new Promise((resolve) => {
    console.log(`${name} démarre`);
    setTimeout(() => {
      console.log(`${name} termine`);
      resolve();
    }, ms);
  });

const failingTask = (name: string, ms: number): Promise<void> =>
  new Promise((resolve, reject) => {
    console.log(`${name} démarre`);
    setTimeout(() => {
      console.log(`${name} a échoué avec l'erreur : One or more errors occurred. ([Erreur simulée])`);
      reject();
    }, ms);
  });

await task("A", 2000);

const promiseB = task("B", 3000);
const promiseC = task("C", 1000);

const promiseF = promiseC.then(() => task("F", 8000));

const promiseD = Promise.all([promiseB, promiseC])
  .then(() => failingTask("D", 4000));

const promiseE = promiseD.then(
  () => task("E", 3000),
  () => console.log("E ne peut pas démarrer en raison de l'échec de D.")
);

await Promise.allSettled([promiseF, promiseE]);
console.log("Exécution du workflow terminée avec des erreurs.");
export { };

