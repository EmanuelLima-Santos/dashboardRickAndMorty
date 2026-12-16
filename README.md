# Rick and Morty Dashboard

**Aluno:** Emanuel Lima Santos  
**Matrícula:** PREENCHER COM SUA MATRÍCULA

## Objetivo

Dashboard frontend responsivo para consultar personagens e episódios da série Rick and Morty. As informações são carregadas em tempo de execução da API pública, com busca, filtros, paginação e estados visuais para carregamento, falhas e resultados vazios.

## Tecnologias utilizadas

- React 18.3.1
- Vite 6 (servidor de desenvolvimento e build)
- JavaScript com módulos ES
- CSS responsivo
- Lucide React 0.468 (ícones)
- Rick and Morty API (requisições HTTP usando Fetch API)

## Requisitos

- Windows 10/11, macOS ou uma distribuição Linux atual.
- Git 2.30 ou superior.
- Node.js 20 LTS ou 22 LTS (inclui npm 10 ou superior).
- Conexão ativa com a internet para instalar as dependências e consultar a Rick and Morty API. As imagens dos personagens também são servidas pela API.
- Um navegador atualizado (Chrome, Firefox, Edge ou Safari).

## Instalação e execução

Os comandos abaixo partem de um computador sem cópia prévia do projeto ou dependências instaladas. No terminal, execute:

```bash
git clone https://github.com/SEU-USUARIO/dashboardRickAndMorty.git
cd dashboardRickAndMorty
npm install
npm run dev
```

O Vite informa no terminal o endereço local. Por padrão, abra **http://localhost:5173/** no navegador. Para encerrar o servidor, pressione `Ctrl+C` no terminal.

O projeto não exige backend, arquivo `.env`, banco de dados ou configuração adicional. O navegador precisa ter acesso à internet para consultar a API.

## Recursos da aplicação

- **Personagens:** pesquisa por nome e filtros por status, espécie e gênero. Os cartões exibem imagem, status, espécie, gênero, origem e localização atual.
- **Episódios:** busca por nome ou código (por exemplo, `S01E01`). Os cartões exibem nome, código, temporada, número do episódio e data de exibição.
- **Paginação:** navegação pelas páginas informadas pela API.
- **Estados da interface:** indicadores de carregamento, mensagem para filtros sem resultados, mensagem de erro e botão para tentar novamente.
- **Navegação responsiva:** alternância entre personagens e episódios, com layout adaptado para telas menores.

## API utilizada

Rick and Morty API: <https://rickandmortyapi.com/>  
Documentação oficial: <https://rickandmortyapi.com/documentation>  
Personagens: <https://rickandmortyapi.com/api/character>  
Episódios: <https://rickandmortyapi.com/api/episode>

A aplicação faz chamadas HTTP GET diretamente do frontend. Os dados e as imagens dependem da disponibilidade da API e de conexão com a internet.

## Build de produção

Para gerar os arquivos estáticos de produção:

```bash
npm run build
```

Os arquivos gerados ficam em `dist/`. Para visualizar o build localmente, execute `npm run preview` e acesse o endereço informado pelo Vite.
