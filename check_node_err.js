const fs = require('fs');
try {
  require('child_process').execSync('node server.js', {cwd: __dirname + '/backend', stdio: 'pipe'});
  fs.writeFileSync(__dirname + '/backend_success.txt', 'success');
} catch (e) {
  fs.writeFileSync(__dirname + '/backend_err.txt', e.stderr ? e.stderr.toString() : e.message);
  fs.writeFileSync(__dirname + '/backend_out.txt', e.stdout ? e.stdout.toString() : '');
}
