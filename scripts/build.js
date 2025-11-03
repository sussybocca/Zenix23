const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const zenixConfigPath = path.join(projectRoot, 'zenix.json');

function throwZenixError(msg) {
    console.error('ZENIX ERROR:', msg);
    process.exit(1);
}

// Load zenix.json
let zenixConfig;
try {
    zenixConfig = JSON.parse(fs.readFileSync(zenixConfigPath, 'utf-8'));
} catch (err) {
    throwZenixError('Invalid or missing zenix.json');
}

// Helper: recursively collect files with certain extensions
function collectFiles(folder, extensions) {
    if (!fs.existsSync(folder)) return [];
    let collected = [];
    const items = fs.readdirSync(folder);
    for (const item of items) {
        const fullPath = path.join(folder, item);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            collected = collected.concat(collectFiles(fullPath, extensions));
        } else if (extensions.includes(path.extname(item))) {
            const content = fs.readFileSync(fullPath, 'utf-8').trim();
            if (content.length === 0) throwZenixError(`File is empty: ${fullPath}`);
            collected.push({ path: fullPath, content });
        }
    }
    return collected;
}

// Define folders
const frontendFolder = path.join(projectRoot, 'src/packages');
const stylesFolder = path.join(projectRoot, 'src/packages/styles');
const assetsFolder = path.join(projectRoot, 'src/assets');
const indexHtmlPath = path.join(projectRoot, 'index.html');

if (!fs.existsSync(indexHtmlPath)) throwZenixError('index.html is missing');

// Collect frontend files
const jsFiles = collectFiles(frontendFolder, ['.js', '.jsx', '.tsx']);
const cssFiles = collectFiles(stylesFolder, ['.css']);
const htmlFiles = collectFiles([frontendFolder, assetsFolder], ['.html']); // optional extra html

// Build final Zenix.html
let finalHtml = fs.readFileSync(indexHtmlPath, 'utf-8');

// Inject CSS
let cssContent = cssFiles.map(f => f.content).join('\n');
if (cssContent) finalHtml = finalHtml.replace('</head>', `<style>\n${cssContent}\n</style>\n</head>`);

// Inject JS
let jsContent = jsFiles.map(f => f.content).join('\n');
if (jsContent) finalHtml = finalHtml.replace('</body>', `<script>\n${jsContent}\n</script>\n</body>`);

// Optional: inject any standalone HTML from assets or packages
let htmlContent = htmlFiles.map(f => f.content).join('\n');
if (htmlContent) finalHtml = finalHtml.replace('</body>', `${htmlContent}\n</body>`);

// Write final bundle
const buildDir = path.join(projectRoot, 'Zenix/Build/dist');
if (!fs.existsSync(buildDir)) fs.mkdirSync(buildDir, { recursive: true });
const finalPath = path.join(buildDir, 'Zenix.html');
fs.writeFileSync(finalPath, finalHtml, 'utf-8');

console.log(`✅ Zenix build completed! Bundled into: ${finalPath}`);
