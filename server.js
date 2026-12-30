import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(function(req, res, next) {
    res.setHeader("Content-Security-Policy", "default-src 'self'; script-src 'self' 'unsafe-inline'");
    return next();
});

app.use(express.static(__dirname + '/'));
app.listen(process.env.PORT || 3000);

console.log('Listening on port ', 3000);
