const fs = require('fs');

const xmlPath = './public/blogger-theme.xml';
let xml = fs.readFileSync(xmlPath, 'utf8');

// Replace raw & with &amp; if not already part of valid XML entity or CDATA
// Look for & that is not &amp;, &lt;, &gt;, &quot;, &apos;, &#...
const fixedXml = xml.replace(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g, '&amp;');

if (fixedXml !== xml) {
  fs.writeFileSync(xmlPath, fixedXml, 'utf8');
  console.log("Fixed unescaped ampersands in blogger-theme.xml!");
} else {
  console.log("No unescaped ampersands found.");
}
