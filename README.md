<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Euller Batista, Desenvolvedor Back-end Júnior" />
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/euller-batista"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-euller--batista-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="mailto:eullersb@hotmail.com"><img alt="E-mail" src="https://img.shields.io/badge/E--mail-eullersb%40hotmail.com-D14836?style=for-the-badge&logo=maildotru&logoColor=white" /></a>
  <img alt="Marília-SP" src="https://img.shields.io/badge/Marília--SP-Brasil-3fb950?style=for-the-badge&logo=googlemaps&logoColor=white" />
  <img alt="Aberto a vagas" src="https://img.shields.io/badge/Aberto_a-vagas_júnior-58a6ff?style=for-the-badge" />
</p>

## 👋 Sobre mim

Sou desenvolvedor back-end júnior e estudo Engenharia de Computação na **UNIVESP**. Hoje trabalho como Analista de Suporte Técnico N2 em telecom. Lá eu investigo a causa raiz de falhas em redes FTTH, leio indicadores e documento as soluções, e levo essa mesma rotina de diagnóstico para o código.

- 🎯 Busco minha primeira vaga como **desenvolvedor back-end** ou **de sistemas**.
- 🛠️ Trabalho com **Node.js/Express**, **Java** e bancos relacionais: **PostgreSQL**, **MySQL** e **SQLite**.
- 🤖 Desenvolvo com IA, usando o **Claude Code** como par de programação. Eu defino o problema e a arquitetura, reviso o código gerado e testo o resultado.
- 📚 Estou estudando **C# e ASP.NET** (APIs REST e microsserviços).

## 🚀 Projetos em destaque

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/eullerbatista/Studio-Dantas"><img src="assets/studio-dantas.jpg" alt="Tela de agendamento do Studio Dantas" /></a>
      <h3>✂️ <a href="https://github.com/eullerbatista/Studio-Dantas">Studio Dantas</a></h3>
      <p>Sistema de agendamento online para um salão de beleza real, que antes controlava a agenda à mão.</p>
      <ul>
        <li>API REST com cerca de 20 rotas, organizada em controllers, middlewares e services</li>
        <li>PostgreSQL (Supabase) com índice único que impede dois agendamentos no mesmo horário</li>
        <li>Autenticação JWT com papéis, login Google (OAuth 2.0), Gmail API e Google Calendar</li>
        <li>Painel com faturamento, ticket médio e exportação CSV</li>
      </ul>
      <p>
        <img src="https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white" />
        <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" />
        <img src="https://img.shields.io/badge/PostgreSQL-4169E1?logo=postgresql&logoColor=white" />
        <img src="https://img.shields.io/badge/Vue_3-42B883?logo=vuedotjs&logoColor=white" />
        <img src="https://img.shields.io/badge/JWT-000000?logo=jsonwebtokens&logoColor=white" />
      </p>
    </td>
    <td width="50%" valign="top">
      <img src="assets/autovagas.jpg" alt="Tela de cadastro de vaga do AutoVagas" />
      <h3>🔎 AutoVagas <sub><sup>(código privado)</sup></sub></h3>
      <p>Aplicação web que organiza a busca de emprego, desde encontrar a vaga até a candidatura.</p>
      <ul>
        <li>Integra as APIs públicas de vagas da Gupy, do Greenhouse e do Lever</li>
        <li>Calcula uma nota de aderência e filtra por cidade, modelo de trabalho e contrato</li>
        <li>Usa a API do Claude com saídas estruturadas (JSON Schema) para analisar a vaga e gerar currículo em DOCX e PDF</li>
        <li>Preenche formulários com Playwright, mas sempre para antes do envio, para revisão humana</li>
      </ul>
      <p>
        <img src="https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white" />
        <img src="https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white" />
        <img src="https://img.shields.io/badge/Playwright-2EAD33?logo=playwright&logoColor=white" />
        <img src="https://img.shields.io/badge/Claude_API-D97757?logo=anthropic&logoColor=white" />
      </p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/banana-clash.jpg" alt="Campo de batalha do Banana Clash" />
      <h3>🍌 Banana Clash <sub><sup>(código privado)</sup></sub></h3>
      <p>Jogo 3D cooperativo de defesa por ondas, feito em Godot 4.</p>
      <ul>
        <li>Multijogador em rede local (cooperativo e um contra um) e rival controlado por IA</li>
        <li>Dez personagens jogáveis, oito tipos de inimigo, chefe em fases e 25 ondas</li>
        <li>Testes automáticos e um piloto automático que simula partidas para ajustar o balanceamento</li>
        <li>Instaladores para Windows e Linux, com atualização por patches</li>
      </ul>
      <p>
        <img src="https://img.shields.io/badge/Godot_4-478CBF?logo=godotengine&logoColor=white" />
        <img src="https://img.shields.io/badge/GDScript-355570?logo=godotengine&logoColor=white" />
        <img src="https://img.shields.io/badge/Blender-E87D0D?logo=blender&logoColor=white" />
      </p>
    </td>
    <td width="50%" valign="top">
      <h3>📻 <a href="https://github.com/eullerbatista/radiobot-discord">Rádio Mix FM: bot para Discord</a></h3>
      <p>Bot que transmite uma rádio ao vivo, 24 horas por dia, em canais de voz do Discord.</p>
      <ul>
        <li>Pipeline de áudio: stream AAC, conversão para PCM 48 kHz com FFmpeg e codificação Opus</li>
        <li>Reconexão automática e logs para diagnosticar falhas</li>
        <li>Publicado em VPS Linux com PM2, com documentação de deploy</li>
      </ul>
      <p>
        <img src="https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white" />
        <img src="https://img.shields.io/badge/discord.js-5865F2?logo=discord&logoColor=white" />
        <img src="https://img.shields.io/badge/FFmpeg-007808?logo=ffmpeg&logoColor=white" />
        <img src="https://img.shields.io/badge/Linux-FCC624?logo=linux&logoColor=black" />
      </p>
    </td>
  </tr>
</table>

### Outros projetos

| Projeto | O que é | Stack |
|---|---|---|
| [Sistema de Agendamento Clínico](https://github.com/eullerbatista/projeto_univesp) | Projeto Integrador I da UNIVESP, em dupla: API REST com CRUD completo e quatro tabelas relacionadas | Node.js · Express · Sequelize · SQLite |
| [Calculadora de IP](https://github.com/eullerbatista/calculadora-ip) | Calcula quantos hosts cabem num endereçamento IP | Node.js · JavaScript |
| [Desafio Target Sistemas](https://github.com/eullerbatista/desafio-targetsistemas) | Três exercícios práticos de um processo seletivo | Node.js |
| [REST com ASP.NET 10](https://github.com/eullerbatista/rest-with-asp-net-10-erudio) | Estudos de API REST em C# | C# · ASP.NET |

## 🧰 Tecnologias

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express,js,ts,java,spring,postgres,mysql,sqlite,vue,html,css&perline=12" alt="Linguagens e frameworks" />
</p>
<p>
  <img src="https://skillicons.dev/icons?i=git,github,linux,cs,dotnet,godot,blender,vscode&perline=12" alt="Ferramentas" />
</p>

## 📊 No GitHub

<p>
  <img src="assets/stats.svg" width="49%" alt="Atividade no GitHub" />
  <img src="assets/linguagens.svg" width="49%" alt="Linguagens nos repositórios públicos" />
</p>
