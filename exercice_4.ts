function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchUserProfile() {
  console.log("Récupération du profil utilisateur");
  await delay(2000);

  console.log("Profil utilisateur récupéré");
  return { name: "Alice" };
}

async function fetchUserOrders() {
  console.log("Récupération des commandes");
  await delay(3000);

  console.log("Commandes récupérées");
  return [1, 2, 3, 4];
}

async function fetchUserMessages() {
  console.log("Récupération des messages");
  await delay(1000);

  console.log("\nMessages récupérés");
  return [
    "msg1",
    "msg2",
    "msg3",
    "msg4",
    "msg5",
    "msg6",
    "msg7",
    "msg8",
    "msg9",
    "msg10",
    "msg11",
    "msg12",
  ];
}

const [profile, orders, messages] = await Promise.all([
  fetchUserProfile(),
  fetchUserOrders(),
  fetchUserMessages(),
]);

console.log("\nRésumé utilisateur :");
console.log(`Nom : ${profile.name}`);
console.log(`Commandes : ${orders.length}`);
console.log(`Messages : ${messages.length}`);


export { };

