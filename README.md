# CEW English

Curso adaptativo de inglês (A1 a C2), feito como PWA em JavaScript puro, sem etapa de build.

## Usar

- **No navegador:** https://sturtew.github.io/lexis-engine/ (funciona offline depois da primeira visita e pode ser instalado pelo menu do navegador).
- **No Android (APK):** baixe [cew-english.apk](https://github.com/SturtEw/lexis-engine/releases/latest/download/cew-english.apk) no celular e abra o arquivo. O Android pede para permitir "instalar apps desta fonte" na primeira vez.

O APK leva o app inteiro dentro dele, então funciona sem internet.

## Estrutura

- `www/`: o app (HTML, CSS, JS, currículo em `www/assets/data/curriculum.json` Story Mode em `www/assets/data/stories.json` e aba Falar em `www/assets/data/speaking.json`, gerado de `content/speaking/`).
- `content/`: fonte do conteúdo (níveis, leituras e histórias em `content/stories/`). `npm run build:curriculum` gera os JSON de `www/assets/data/`.
- `android/`: projeto Android gerado pelo [Capacitor](https://capacitorjs.com), que empacota `www/` num app nativo.
- `assets/`: imagens de origem dos ícones do Android.
- `.github/workflows/android.yml`: a cada push na `main`, gera o APK assinado e publica em Releases.
- `.github/workflows/pages.yml`: a cada mudança em `www/`, publica o site no GitHub Pages.

### Código do app (`www/assets/js/`)

A organização muda aos poucos, fase a fase: código novo já nasce no lugar certo.

- `core/`: estado, armazenamento e migrações do progresso salvo (`migrations.js`), rotas, tema, acessibilidade, nuvem e o diário de aprendizagem (`events.js`: todo acerto, lição e prova vira um evento `lexis:learned`).
- `services/`: regras sem tela, testadas em Node por `npm run check` (`scripts/check-services.mjs`): perfil e objetivo, estatísticas, XP e metas, conquistas, revisões espaçadas (`srs.js`: 1, 3, 7, 15, 30, 60 dias), erros por tópico (`mistakes.js`, `topics.js`), teste de nivelamento adaptativo (`placement.js`: 15 a 20 questões, nota por faixa, nunca rebaixa) capítulos do Story Mode (`story.js`), comparação de fala palavra por palavra (`speech-match.js`) e progresso de fala, XP e diagnóstico oral (`speaking.js`).
- `pages/`: telas novas (Dashboard, Conquistas, aba Praticar, Revisões Pendentes, Story Mode, aba Falar).
- Aba Falar: microfone pelo plugin `@capacitor-community/speech-recognition` no APK (permissão RECORD_AUDIO) e Web Speech API no site; sem reconhecimento, autoavaliação. Teste: `npm run e2e:speak` (microfone simulado, também roda no fim de `npm run e2e:flows`).
- `components/`: peças de tela reaproveitadas.
- `features/`: telas e motores mais antigos; vão migrando para `pages/` e `services/`.

## Atualizar o app

1. Edite os arquivos em `www/`.
2. Se mudou JS ou JSON, suba o número em `CACHE_NAME` no `www/sw.js` (ex.: `lexis-engine-v5`).
3. Faça push na `main`. Em alguns minutos sai um novo APK em Releases e o site é atualizado.

## Gerar o APK no computador (Android Studio)

1. Instale as dependências e copie o app para o projeto Android: `npm install` e depois `npx cap sync android` (o Capacitor 9 pede Node 24 ou mais novo).
2. Crie `android/keystore.properties` (não vai para o git) apontando para a chave:

   ```
   storeFile=C:/caminho/para/lexis-release.keystore
   storePassword=...
   keyAlias=lexis
   keyPassword=...
   ```

3. Abra a pasta `android/` no Android Studio e use *Build > Generate App Bundles or APKs > Build APK(s)* com a variante `release`, ou rode `gradlew.bat assembleRelease` dentro de `android/`.
4. O APK sai em `android/app/build/outputs/apk/release/app-release.apk`.

O `versionCode` é o número de commits do repositório, então cada commit novo gera uma versão que o Android aceita instalar por cima da anterior.

O APK é assinado com uma chave guardada nos segredos do repositório (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`). Mantenha uma cópia dessa chave: sem ela, o Android não aceita atualizar o app já instalado.
