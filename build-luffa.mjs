// Собирает Liferay client-extension zip (LUFFA) из dist/ и client-extension.yaml.
// Чистый Node, без shell-команд — работает одинаково на Windows, Linux, в CI.
// Не требует blade/gradle/workspace.
//
// На выходе: build/kai-cx-demo.zip со структурой
//   kai-cx-demo.client-extension-config.json
//   static/**  (всё из dist/)
//
// Запуск: node build-luffa.mjs
import { createWriteStream, existsSync } from 'node:fs';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import archiver from 'archiver';

const PROJECT = 'kai-cx-demo'; // имя client extension = имя zip и config-файла
const DIST = 'dist';
const OUT = 'build';
const STAGE = `${OUT}/luffa`;

// --- 1. читаем yaml -------------------------------------------------------
// Минимальный парсер: нам нужны только имена виджетов и их поля.
function parseYaml(text) {
  const result = {};
  let currentObj = null;
  let inUrls = false;

  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trim().startsWith('#')) continue;

    const topLevel = /^([\w-]+):\s*$/.exec(raw);
    if (topLevel && !raw.startsWith(' ')) {
      const key = topLevel[1];
      if (key === 'assemble') { currentObj = null; inUrls = false; continue; }
      currentObj = {};
      result[key] = currentObj;
      inUrls = false;
      continue;
    }
    if (!currentObj) continue;

    const urlItem = /^\s*-\s+(.+)$/.exec(raw);
    if (inUrls && urlItem) { currentObj.urls.push(urlItem[1].trim()); continue; }

    const field = /^\s+([\w-]+):\s*(.*)$/.exec(raw);
    if (field) {
      const [, k, v] = field;
      if (k === 'urls') { currentObj.urls = []; inUrls = true; continue; }
      inUrls = false;
      currentObj[k] = v === 'true' ? true : v === 'false' ? false : v;
    }
  }
  return result;
}

const yaml = parseYaml(await readFile('client-extension.yaml', 'utf8'));

// --- 2. собираем client-extension-config.json -----------------------------
const config = {};
for (const [id, def] of Object.entries(yaml)) {
  config[id] = {
    name: def.name,
    type: def.type,
    htmlElementName: def.htmlElementName,
    useESM: def.useESM ?? false,
    instanceable: true,
    portletCategoryName: 'category.client-extensions',
    urls: def.urls ?? [],
    cssURLs: def.cssURLs ?? [],
  };
}

// --- 3. стейджим файлы ----------------------------------------------------
if (!existsSync(DIST)) {
  console.error(`Нет папки ${DIST}/ — сначала npm run build`);
  process.exit(1);
}
await rm(OUT, { recursive: true, force: true });
await mkdir(`${STAGE}/static`, { recursive: true });

// dist/ целиком -> static/ (вместе с chunks/)
await cp(DIST, `${STAGE}/static`, { recursive: true });
await writeFile(
  `${STAGE}/${PROJECT}.client-extension-config.json`,
  JSON.stringify(config, null, 2),
);

// --- 4. пакуем zip --------------------------------------------------------
await new Promise((resolve, reject) => {
  const output = createWriteStream(`${OUT}/${PROJECT}.zip`);
  const archive = archiver('zip', { zlib: { level: 9 } });
  output.on('close', resolve);
  archive.on('error', reject);
  archive.pipe(output);
  archive.directory(STAGE, false); // содержимое STAGE в корень zip
  archive.finalize();
});

await rm(STAGE, { recursive: true, force: true });
console.log(`Готово: ${OUT}/${PROJECT}.zip`);
