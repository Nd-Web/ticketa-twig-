// Script to create source.zip for download
import { writeFileSync, readFileSync, readdirSync, statSync } from 'fs';
import { join, relative } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

// Files and directories to exclude
const excludePatterns = [
  'node_modules',
  '.git',
  'dist',
  'build',
  '.vite',
  'bun.lockb',
  'package-lock.json',
  '*.log',
  '.DS_Store',
  'public/source.zip'
];

function shouldExclude(path) {
  return excludePatterns.some(pattern => {
    if (pattern.includes('*')) {
      const regex = new RegExp(pattern.replace('*', '.*'));
      return regex.test(path);
    }
    return path.includes(pattern);
  });
}

function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = join(dirPath, file);
    const relativePath = relative(rootDir, fullPath);

    if (shouldExclude(relativePath)) {
      return;
    }

    if (statSync(fullPath).isDirectory()) {
      arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
    } else {
      arrayOfFiles.push({
        path: relativePath,
        content: readFileSync(fullPath)
      });
    }
  });

  return arrayOfFiles;
}

async function main() {
  console.log('📦 Creating source.zip...');
  
  const files = getAllFiles(rootDir);
  console.log(`✓ Found ${files.length} files to include`);

  try {
    // Try using jszip if available
    const JSZip = (await import('jszip').catch(() => null))?.default;
    
    if (JSZip) {
      const zip = new JSZip();
      files.forEach(file => {
        zip.file(`ticketa-source/${file.path}`, file.content);
      });
      const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });
      writeFileSync(join(rootDir, 'public', 'source.zip'), zipBuffer);
      console.log('✓ Created source.zip with jszip');
    } else {
      // Fallback: create a simple archive info file
      const manifest = {
        name: 'Ticketa Source Code',
        description: 'Production-quality Twig-based ticket management system',
        files: files.map(f => f.path),
        timestamp: new Date().toISOString(),
        note: 'Install jszip package to generate actual ZIP files: npm install jszip'
      };
      writeFileSync(
        join(rootDir, 'public', 'source-manifest.json'),
        JSON.stringify(manifest, null, 2)
      );
      console.log('⚠ jszip not available, created manifest instead');
      console.log('Run: npm install jszip --save-dev');
    }
  } catch (error) {
    console.error('Error creating ZIP:', error);
    process.exit(1);
  }

  console.log('✅ Done!');
}

main();
