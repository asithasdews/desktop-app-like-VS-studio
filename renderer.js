const fs = require('fs');
const path = require('path');
const btn = document.getElementById('saveBtn');
const editor = document.getElementById('editor');

btn.addEventListener('click', () => {
  const content = editor.value;
  const filePath = path.join(__dirname, 'notes.txt');
  fs.writeFileSync(filePath, content);
  alert('Saved successfully!');
});
