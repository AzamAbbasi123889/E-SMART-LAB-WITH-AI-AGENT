const { exec } = require('child_process');
exec('node server.js', { cwd: 'c:\\Users\\HP\\e smart lab with ai\\backend' }, (error, stdout, stderr) => {
    const fs = require('fs');
    fs.writeFileSync('C:\\Users\\HP\\e smart lab with ai\\output_log.txt', JSON.stringify({error: error ? error.message : null, stdout, stderr}));
});
