const readline = require("readline");
const { promisify } = require("util");

const generateModuleRoutes = require("./GenerateModuleRoutes");

// Create a readline interface for reading input from the command line
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Promisify the rl.question method to be able to use it with async/await
const question = promisify(rl.question).bind(rl);

async function main() {
  try {
    // Ask the user to enter the module name
    const moduleName = await question("Enter module name: ");
    if (!moduleName || typeof moduleName !== "string") {
      throw new Error("Invalid module name");
    }

    // Ask the user if they want model based routing
    const routetype = await question(
      "Do you want model based Routing (y/n) ? :"
    );
    if (
      !routetype ||
      typeof routetype !== "string" ||
      (routetype.toLowerCase() !== "y" && routetype.toLowerCase() !== "n")
    ) {
      throw new Error("Invalid input");
    }

    // Generate module routes based on the input
    generateModuleRoutes(moduleName.toLowerCase(), routetype.toLowerCase());
  } catch (err) {
    console.error(err);
  } finally {
    // Close the readline interface
    rl.close();
  }
}

// Call the main function to start the program
main();
