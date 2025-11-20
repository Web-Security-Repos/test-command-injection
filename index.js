const express = require('express');
const { exec } = require('child_process');
const app = express();

app.use(express.urlencoded({ extended: true }));

// Vulnerable to command injection
app.post('/ping', (req, res) => {
  const host = req.body.host;
  // Vulnerable: Unsanitized user input in shell command
  const command = `ping -c 4 ${host}`;
  
  exec(command, (error, stdout, stderr) => {
    if (error) {
      res.status(500).send(`Error: ${error.message}`);
      return;
    }
    res.send(`<pre>${stdout}</pre>`);
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));
