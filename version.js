// The detail page and directory both consume version.json.
(async () => {
  try {
    const response = await fetch('version.json', {cache: 'no-store', signal: AbortSignal.timeout(8000)});
    if (!response.ok) return;
    const release = await response.json();
    if (typeof release.versionName !== 'string' || !/^\d+(?:\.\d+){1,3}$/.test(release.versionName)) return;
    if (release.download !== `today-shift-widget.apk?v=${release.versionName}`) return;
    document.getElementById('app-version').textContent = '当前版本 v' + release.versionName;
    const link = document.getElementById('app-download');
    link.href = release.download;
    link.textContent = '下载 Android 安装包 · v' + release.versionName;
  } catch {
    document.getElementById('app-version').title = '暂时无法核对最新版本，显示上次已确认的版本';
  }
})();
