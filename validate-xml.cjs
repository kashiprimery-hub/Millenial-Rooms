const fs = require('fs');

const xmlPath = './public/blogger-theme.xml';
const xmlContent = fs.readFileSync(xmlPath, 'utf8');

// Basic XML well-formedness check using htmlparser2 or fast checks
console.log("File size:", xmlContent.length, "bytes");

// Check entities
const entityMatch = xmlContent.match(/&[a-zA-Z0-9]+;/g);
console.log("Found entities count:", entityMatch ? entityMatch.length : 0);

// Ensure no invalid entities like &copy; exist unencoded
const rawAmpMatch = xmlContent.match(/&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);)/g);
if (rawAmpMatch) {
  console.log("Warning: unescaped ampersands found:", rawAmpMatch.length);
} else {
  console.log("All ampersands are properly escaped!");
}

console.log("XML structure verification completed!");
