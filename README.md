# BarberBot Landing Page 

Identidade visual preto, caramelo e off-white, logo oficial em public/favicon.png. O vídeo ilustrativo anterior foi mantido.

# BarberBot — Landing page

React + TypeScript + Vite + CSS Modules + Lucide React. Sem backend, Tailwind ou integração com o chatbot real.

## Executar (PowerShell)

Instale Node.js 22 LTS ou compatível. Na pasta do projeto:

```powershell
npm install
npm run dev
```

Abra a URL indicada pelo Vite. Para validar e gerar a versão de produção:

```powershell
npm run build
npm run preview
```

## Personalizar antes de publicar

- Edite `src/config.ts`: WhatsApp comercial (DDI + DDD + número, apenas dígitos), Instagram, e-mail, preços e limites reais. Sem número, os botões mostram aviso de configuração.
- Coloque sua foto em `public/foto.png`. Há fallback caso não exista.
- Grave uma demonstração real, coloque em `public/demo.mp4` e configure `demoVideo: '/demo.mp4'`. A seção de vídeo só aparece quando configurada.
- Mantenha `commercialReady: false` até homologar o produto e aprovar a oferta. Revise todas as funcionalidades e condições comerciais antes de publicar.
- A demonstração é local, baseada em regras, não usa IA nem agenda real. Não coleta ou envia dados; mensagens ficam na memória da página.
- Inclua links para sua política de privacidade e termos aprovados antes da operação comercial. Não há analytics instalado. As fontes Google são carregadas externamente; considere hospedá-las localmente e revisar privacidade.
- Confirme preços, duração da oferta, limites, licenciamento e riscos da integração não oficial.

## Firebase Hosting

Crie um projeto em https://console.firebase.google.com/ e execute:

```powershell
npm run build
npx firebase-tools login
npx firebase-tools deploy --only hosting --project SEU_ID_DO_PROJETO
```

O firebase.json já aponta para dist. Configure domínio personalizado no console, se desejar. Não publique chaves ou credenciais do BarberBot neste projeto.

## Atualização 1.1
Vídeo ilustrativo silencioso incluído; veja GRAVACAO-REAL.md para substituição. Política e termos em public, com links no rodapé. São minutas: preencher identificação e contato, revisar com profissional jurídico e implementar retenção, medição de limites e suporte antes da contratação. Limites e preços propostos, não validados. Mantenha commercialReady false.
