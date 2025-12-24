"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

const JavaScriptObfuscator = require('javascript-obfuscator');
const fs = require('fs');
 
function obfuscate(inputPath, outputPath) {
    const code = fs.readFileSync(inputPath, 'utf8');
    const obfuscated = JavaScriptObfuscator.obfuscate(code);
    fs.writeFileSync(outputPath, obfuscated.getObfuscatedCode());
}
 
builder.onCompileFinish(function (event) {
    const inputPath = 'path/to/your/minified/file.js'; // 路径根据你的项目结构调整
    const outputPath = 'path/to/your/obfuscated/file.js'; // 路径根据你的项目结构调整
    obfuscate(inputPath, outputPath);
});