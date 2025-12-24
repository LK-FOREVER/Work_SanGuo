import { BuildHook, BuildResult } from 'cc-plugin';

export const load: BuildHook.load = async function() {
  console.log('[Custom Build Plugin] Loaded');
};

export const unload: BuildHook.unload = async function() {
  console.log('[Custom Build Plugin] Unloaded');
};

// 构建完成后触发混淆脚本
export const onAfterBuild: BuildHook.onAfterBuild = async function(options: BuildResult) {
  console.log('[Custom Build Plugin] Obfuscating scripts...');
  const { execSync } = require('child_process');
  const path = require('path');

  // 混淆构建目录中的 JS 文件
  const buildDir = path.join(options.dest, 'assets');
  execSync(
    `npx javascript-obfuscator ${buildDir}/**/*.js --output ${buildDir} --config obfuscator-config.json`,
    { stdio: 'inherit' }
  );
  console.log('[Custom Build Plugin] Obfuscation completed!');
};