const pluginSlug = document.getElementById("slug");
const pluginName = document.getElementById("name");
const pluginVersion = document.getElementById("version");
const pluginInstall = document.getElementById("install");
const pluginShortcodeName = document.getElementById("shortcode-name");
const pluginShortcode = document.getElementById("shortcode");
const createBtn = document.getElementById("btn");


function generateFile() {
  const text = `
# ${pluginName.value} (Contributor+) Stored-XSS
The ${pluginName.value} plugin version: ${pluginVersion.value} is vulnerable to an Authenticated (Contributor+) Stored-XSS attack using the \`${pluginShortcodeName.value}\` shortcode.
## Affected Plugin

Title: ${pluginName.value}
installations: ${pluginInstall.value}
Version: ${pluginVersion.value}
Slug: ${pluginSlug.value}
Link: https://wordpress.org/plugins/${pluginSlug.value}/

## Proof of Concept


1. Install the \`${pluginSlug.value}\` plugin

2. Use one the following shortcode \`${pluginShortcode.value}\`

3. Observe JavaScript execution on page
  `;

    const blob = new Blob([text], { type: "text/plain" });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${pluginSlug.value}.txt`;

    link.click();
}

createBtn.addEventListener("click", generateFile)

