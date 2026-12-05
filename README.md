# Lexis Engine

Curso adaptativo de inglês (A1 a C2), feito como PWA em JavaScript puro, sem etapa de build.

## Usar

- **No navegador:** https://sturtew.github.io/lexis-engine/ (funciona offline depois da primeira visita e pode ser instalado pelo menu do navegador).
- **No Android (APK):** baixe [lexis-engine.apk](https://github.com/SturtEw/lexis-engine/releases/latest/download/lexis-engine.apk) no celular e abra o arquivo. O Android pede para permitir "instalar apps desta fonte" na primeira vez.

O APK leva o app inteiro dentro dele, então funciona sem internet.

## Estrutura

- `www/`: o app (HTML, CSS, JS, currículo em `www/assets/data/curriculum.json`).
- `android/`: projeto Android gerado pelo [Capacitor](https://capacitorjs.com), que empacota `www/` num app nativo.
- `assets/`: imagens de origem dos ícones do Android.
- `.github/workflows/android.yml`: a cada push na `main`, gera o APK assinado e publica em Releases.
- `.github/workflows/pages.yml`: a cada mudança em `www/`, publica o site no GitHub Pages.

## Atualizar o app

1. Edite os arquivos em `www/`.
2. Se mudou JS ou JSON, suba o número em `CACHE_NAME` no `www/sw.js` (ex.: `lexis-engine-v5`).
3. Faça push na `main`. Em alguns minutos sai um novo APK em Releases e o site é atualizado.

O APK é assinado com uma chave guardada nos segredos do repositório (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`). Mantenha uma cópia dessa chave: sem ela, o Android não aceita atualizar o app já instalado.
