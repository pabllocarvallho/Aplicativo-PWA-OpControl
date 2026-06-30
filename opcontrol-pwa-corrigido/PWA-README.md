# OpControl PWA — instruções

Este projeto agora é um PWA instalável e funciona offline (telas/assets já visitados).

## Como rodar localmente
```
npm install
npm run dev      # frontend + pocketbase
```

## Como gerar a versão instalável (build)
```
npm install
npm run build
```
A saída ficará em `dist/apps/web`. Sirva esses arquivos por **HTTPS** (ou `http://localhost`) — o service worker só funciona nesses contextos.

Para testar localmente o build:
```
npm run start
```
Abra no celular pelo mesmo IP/HTTPS e use “Adicionar à tela inicial”.

## O que foi adicionado
- `apps/web/public/manifest.webmanifest` + ícones (192, 512, maskable, apple-touch).
- Tags `manifest`, `theme-color`, `apple-touch-icon`, viewport e título no `index.html`.
- `vite-plugin-pwa` configurado em `vite.config.js`:
  - `registerType: autoUpdate`, `injectRegister: null`, SW em `/sw.js`.
  - Navegações: `NetworkFirst` com fallback para `/index.html` (offline).
  - Assets JS/CSS: `StaleWhileRevalidate`. Imagens/fontes: `CacheFirst`.
- `src/pwa.js` registra o SW somente em produção, fora de iframe/preview, e suporta `?sw=off` para desinstalar.

## Importante
- O service worker **não** registra em desenvolvimento (`npm run dev`). Só após o `build`.
- Dados do **PocketBase** continuam exigindo rede — o offline cobre o app shell e telas/recursos já carregados.
- Se algum dia precisar “matar” o SW em um navegador: abrir a URL com `?sw=off`.
