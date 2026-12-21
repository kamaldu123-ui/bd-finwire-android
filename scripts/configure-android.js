const fs = require('fs');
const path = require('path');

// 1. Update AndroidManifest.xml with network permissions & cleartext support
const manifestPath = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let manifest = fs.readFileSync(manifestPath, 'utf8');

  if (!manifest.includes('android.permission.ACCESS_NETWORK_STATE')) {
    manifest = manifest.replace(
      '<uses-permission android:name="android.permission.INTERNET" />',
      '<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />'
    );
  }

  if (!manifest.includes('android:usesCleartextTraffic')) {
    manifest = manifest.replace(
      '<application',
      '<application\n        android:usesCleartextTraffic="true"'
    );
  }

  fs.writeFileSync(manifestPath, manifest, 'utf8');
  console.log('Updated AndroidManifest.xml successfully.');
}

// 2. Apply custom BD FinWire app icon across Android mipmap folders
const iconSrc = path.join(__dirname, '..', 'assets', 'icon.png');
const resDir = path.join(__dirname, '..', 'android', 'app', 'src', 'main', 'res');

if (fs.existsSync(iconSrc) && fs.existsSync(resDir)) {
  const anydpiDir = path.join(resDir, 'mipmap-anydpi-v26');
  if (fs.existsSync(anydpiDir)) {
    fs.rmSync(anydpiDir, { recursive: true, force: true });
    console.log('Removed default mipmap-anydpi-v26 adaptive wrapper.');
  }

  const mipmaps = [
    'mipmap-mdpi',
    'mipmap-hdpi',
    'mipmap-xhdpi',
    'mipmap-xxhdpi',
    'mipmap-xxxhdpi'
  ];

  for (const folder of mipmaps) {
    const targetDir = path.join(resDir, folder);
    if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });
    fs.copyFileSync(iconSrc, path.join(targetDir, 'ic_launcher.png'));
    fs.copyFileSync(iconSrc, path.join(targetDir, 'ic_launcher_round.png'));
    fs.copyFileSync(iconSrc, path.join(targetDir, 'ic_launcher_foreground.png'));
  }
  console.log('Installed custom BD FinWire launcher icons.');
}
