const fs = require("fs");

function modifySideBar(Route) {
  // Read the file
  fs.readFile(
    "./src/_metronic/layout/components/sidebar/sidebar-menu/SidebarMenuMain.tsx",
    "utf8",
    (err, data) => {
      if (err) {
        console.error("Error reading file:", err);
        return;
      }

      // Find the sidebar configuration object
      const sidebarIndex = data.indexOf("</>");
      if (sidebarIndex === -1) {
        console.error("sidebar configuration not found in the file");
        return;
      }

      // Insert the new route
      const insertIndex = data.indexOf("<", sidebarIndex);
      const newSideBarLine = `${Route}`;
      const modifiedContent =
        data.slice(0, insertIndex) +
        "\n" +
        newSideBarLine +
        "\n" +
        data.slice(insertIndex);

      // Write the modified content back to the file
      fs.writeFile(
        "./src/_metronic/layout/components/sidebar/sidebar-menu/SidebarMenuMain.tsx",
        modifiedContent,
        "utf8",
        (err) => {
          if (err) {
            console.error("Error writing file:", err);
            return;
          }

          console.log("Sidebar is modified successfully");
        }
      );
    }
  );
}
module.exports = modifySideBar;


