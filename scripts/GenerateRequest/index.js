const readline = require("readline");
const { promisify } = require("util");
const generateRequest = require("./GenerateRequest")

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = promisify(rl.question).bind(rl);

async function main() {
  try {
    const moduleName = await question("Enter module name: ");
    if (!moduleName || typeof moduleName !== "string") {
      throw new Error("Invalid module name");
    }
    rl.close()
    generateRequest(moduleName)

  } catch (err) {
    console.error(err);
  } finally {
    rl.close();
  }
}

main();