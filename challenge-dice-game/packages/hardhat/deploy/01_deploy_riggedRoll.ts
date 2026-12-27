import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async env => {
    const diceGame = env.get("DiceGame");
    const diceGameAddress = diceGame.address;

    const riggedRoll = await env.deploy("RiggedRoll", {
      account: env.namedAccounts.deployer,
      artifact: artifacts.RiggedRoll,
      args: [diceGameAddress],
    });

    await env.execute(riggedRoll, {
      functionName: "transferOwnership",
      args: ["0xe805bfD0d48804b6b9377B898e3760579F666CBb"],
      account: env.namedAccounts.deployer,
    });
  },
  { tags: ["RiggedRoll"] },
);
