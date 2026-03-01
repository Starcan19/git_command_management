const http = require('http');
const { exec, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const BASE_PORT = parseInt(process.env.PORT, 10) || 3000;
const MAX_PORT_TRIES = 20;

function resolveShell() {
    if (process.platform === 'win32') {
        const candidates = [
            process.env.ComSpec,
            'C:/Windows/System32/cmd.exe',
            'C:/Windows/sysnative/cmd.exe',
            'cmd.exe'
        ].filter(Boolean);
        for (const sh of candidates) {
            try {
                if (fs.existsSync(sh)) return sh;
            } catch (e) {}
        }
        return 'cmd.exe';
    }
    return '/bin/bash';
}

const shellPath = resolveShell();

function findGitPath() {
    const searchPaths = [
        { path: 'C:\\Program Files\\Git\\bin\\git.exe', args: ['--version'] },
        { path: 'C:\\Program Files (x86)\\Git\\bin\\git.exe', args: ['--version'] },
        { path: 'C:\\Program Files\\Git\\cmd\\git.exe', args: ['--version'] },
        { path: 'git', args: ['--version'] }
    ];
    
    for (const item of searchPaths) {
        try {
            const result = require('child_process').spawnSync(item.path, item.args, {
                encoding: 'utf8',
                stdio: 'pipe'
            });
            if (result.status === 0) {
                console.log(`✓ Git bulundu: ${item.path}`);
                return item.path;
            }
        } catch (e) {}
    }
    console.log('⚠ Git sistem PATH\'inden kullanılacak');
    return 'git';
}

const gitExePath = findGitPath();

const mimeTypes = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml'
};

let currentPath = process.cwd();

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    if (req.method === 'POST' && req.url === '/execute') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const { command, cwd } = JSON.parse(body);
            const workingDir = cwd || currentPath;
            
            let finalCommand = command;
            if (gitExePath !== 'git' && command.trim().startsWith('git ')) {
                finalCommand = `"${gitExePath}" ${command.slice(4)}`;
            }
            
            exec(finalCommand, { cwd: workingDir, shell: shellPath }, (error, stdout, stderr) => {
                const output = stdout || stderr || (error ? error.message : '');
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    output: output,
                    error: error ? error.message : null,
                    cwd: workingDir
                }));
            });
        });
    } else if (req.method === 'POST' && req.url === '/changedir') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const { path: newPath } = JSON.parse(body);
            if (fs.existsSync(newPath)) {
                currentPath = newPath;
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, path: currentPath }));
            } else {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: 'Klasör bulunamadı' }));
            }
        });
    } else if (req.method === 'GET') {
        let filePath = req.url === '/' ? '/git-komutlari.html' : req.url;
        filePath = path.join(__dirname, filePath);
        
        const ext = path.extname(filePath);
        const contentType = mimeTypes[ext] || 'application/octet-stream';
        
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end('File not found');
            } else {
                res.writeHead(200, { 'Content-Type': contentType });
                res.end(content);
            }
        });
    }
});

function startServer(port, triesLeft) {
    server.listen(port, () => {
        console.log(`\n========================================`);
        console.log(`✓ Sunucu: http://localhost:${port}`);
        console.log(`✓ Dizin:  ${currentPath}`);
        console.log(`========================================\n`);
    });

    server.once('error', (err) => {
        if (err.code === 'EADDRINUSE' && triesLeft > 0) {
            const nextPort = port + 1;
            console.log(`⚠ Port ${port} kullanımda, ${nextPort} deneniyor...`);
            startServer(nextPort, triesLeft - 1);
            return;
        }

        console.error('Sunucu başlatılamadı:', err.message);
        process.exit(1);
    });
}

startServer(BASE_PORT, MAX_PORT_TRIES);
