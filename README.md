# Site da Future

React, TypeScript, Vite, Tailwind CSS e Lucide Icons.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/ para publicar (na Vercel o preset "Vite" já funciona)
```

## Antes de publicar

1. **Contato:** preencha `src/config.ts` (WhatsApp, e-mail, redes). Sem isso, o formulário apenas copia a mensagem.
2. **Capturas dos projetos:** rode
   `npm i --no-save playwright && npx playwright install chromium && npm run capturar`,
   ou salve prints em `src/assets/projects/` com os nomes `pitstop-desktop`, `pitstop-mobile`,
   `recitransfer-desktop` e `recitransfer-mobile` (.jpg, .png ou .webp). Proporções: 1280×800 e 390×844.
   Sem capturas, as molduras carregam o site real ao vivo.
3. **Compartilhamento:** em `index.html`, troque `og:image` pela URL completa do seu domínio.
