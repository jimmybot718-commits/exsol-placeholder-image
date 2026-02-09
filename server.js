const http = require('http');
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('canvas');

const PORT = process.env.PORT || 3005;

function parseUrl(url) {
    // Parse: /600x400/cccccc/666666?text=Hello
    const urlObj = new URL(url, 'http://localhost');
    const pathname = urlObj.pathname;
    const text = urlObj.searchParams.get('text');
    
    // Remove leading slash and extension
    const parts = pathname.slice(1).replace(/\.(png|jpg|jpeg|webp)$/, '').split('/');
    
    // Parse dimensions
    const dimensions = parts[0]?.match(/^(\d+)x(\d+)$/);
    if (!dimensions) return null;
    
    const width = Math.min(parseInt(dimensions[1]), 2000);
    const height = Math.min(parseInt(dimensions[2]), 2000);
    const bgColor = parts[1] ? `#${parts[1]}` : '#cccccc';
    const textColor = parts[2] ? `#${parts[2]}` : '#666666';
    
    return { width, height, bgColor, textColor, text: text || `${width}×${height}` };
}

function generateImage(params) {
    const { width, height, bgColor, textColor, text } = params;
    
    const canvas = createCanvas(width, height);
    const ctx = canvas.getContext('2d');
    
    // Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);
    
    // Text
    const fontSize = Math.min(width, height) / 8;
    ctx.fillStyle = textColor;
    ctx.font = `bold ${fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, width / 2, height / 2);
    
    return canvas.toBuffer('image/png');
}

const server = http.createServer((req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    
    // Serve main page
    if (req.method === 'GET' && (req.url === '/' || req.url === '/index.html')) {
        const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(html);
        return;
    }
    
    // Generate placeholder image
    if (req.method === 'GET' && req.url.match(/^\/\d+x\d+/)) {
        try {
            const params = parseUrl(req.url);
            if (!params) {
                res.writeHead(400);
                res.end('Invalid format. Use: /600x400 or /600x400/cccccc/666666');
                return;
            }
            
            const buffer = generateImage(params);
            
            res.writeHead(200, {
                'Content-Type': 'image/png',
                'Content-Length': buffer.length,
                'Cache-Control': 'public, max-age=86400'
            });
            res.end(buffer);
        } catch (err) {
            console.error('Error generating image:', err);
            res.writeHead(500);
            res.end('Error generating image');
        }
        return;
    }
    
    res.writeHead(404);
    res.end('Not found');
});

server.listen(PORT, () => {
    console.log(`🖼️ ExSol Placeholder running on http://localhost:${PORT}`);
});
