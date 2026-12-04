# SGC — Painel administrativo

Painel web do Sistema de Gestão e Controle (SGC): patrimônio, estrutura física, funcionários, catálogo, ordens de serviço, movimentações, relatórios, usuários e auditoria. Consome a API REST do backend ([backend-sgc](https://github.com/dev-CarlosAndrey/backend-sgc)).

Feito com React 19, TypeScript, Vite, Mantine e ApexCharts.

## Como rodar

Requisitos: Node.js 20 ou superior e o backend em execução.

```bash
npm install
cp .env.example .env   # ajuste o endereço do backend, se precisar
npm run dev            # servidor de desenvolvimento (http://localhost:5173)
```

Outros comandos:

```bash
npm run build     # verificação de tipos (tsc -b) e build de produção em dist/
npm run preview   # serve o build de produção localmente
npm run lint      # eslint
```

## Configuração

O endereço do backend vem da variável de ambiente `VITE_API_URL` (RNF20), lida em `src/config/env.ts`:

| Variável | Padrão | Descrição |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8080` | Origem do backend, sem `/api/v1` e sem barra no final. As chamadas vão para `<VITE_API_URL>/api/v1`, e as fotos e logotipos, para `<VITE_API_URL>/uploads/...`. |

O Vite grava o valor no momento do build. Para outro ambiente, defina a variável e gere o build de novo, por exemplo:

```bash
VITE_API_URL=https://sgc.exemplo.edu.br npm run build
```

O arquivo `.env` não é versionado; o modelo é o `.env.example`.

## Perfis de acesso

O menu e as rotas seguem o perfil do usuário logado. Painel de indicadores, funcionários, relatórios, usuários e auditoria são só do perfil ADMIN; quem não é administrador e abre um desses endereços volta para as ordens de serviço. O backend também recusa essas chamadas (403), então a proteção dos dados não depende do painel.
