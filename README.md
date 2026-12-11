<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Euller Batista, Desenvolvedor Back-end Júnior" />
</p>

<p align="center">
  <a href="https://www.linkedin.com/in/euller-batista"><img alt="LinkedIn" src="https://img.shields.io/badge/LinkedIn-euller--batista-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="mailto:eullersb@hotmail.com"><img alt="E-mail" src="https://img.shields.io/badge/E--mail-eullersb%40hotmail.com-D14836?style=for-the-badge&logo=maildotru&logoColor=white" /></a>
  <img alt="Marília-SP" src="https://img.shields.io/badge/Marília--SP-Brasil-3fb950?style=for-the-badge&logo=googlemaps&logoColor=white" />
  <img alt="Aberto a vagas" src="https://img.shields.io/badge/Aberto_a-vagas_júnior-58a6ff?style=for-the-badge" />
</p>

## Sobre mim

**Objetivo:** Desenvolvedor Back-end Júnior

Sou estudante de Engenharia de Computação na UNIVESP e tenho forte atuação com Node.js, APIs REST e bancos de dados relacionais. Antes de programar, passei anos no suporte técnico: hoje sou Analista de Suporte N2 em uma provedora de internet, onde investigo falhas em redes FTTH até achar a causa raiz. Esse hábito de diagnosticar antes de mexer é o que mais levo para o código.

- Desenvolvo APIs REST com Node.js e Express, com autenticação JWT e OAuth 2.0.
- Modelo e consulto bancos PostgreSQL, MySQL e SQLite, usando Sequelize como ORM.
- Uso Git e GitHub no dia a dia e publico em Linux, Netlify e VPS com PM2.
- Programo com IA, tendo o Claude Code como par de programação: eu defino o problema e a arquitetura, reviso o código e testo cada entrega.
- Estudo Java, C# e ASP.NET para ampliar a base em back-end.

## Projetos em destaque

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://github.com/eullerbatista/Studio-Dantas"><img src="assets/studio-dantas.jpg" alt="Tela de agendamento do Studio Dantas" /></a>
      <h3><a href="https://github.com/eullerbatista/Studio-Dantas">Studio Dantas</a></h3>
      <p>Um salão de beleza de verdade controlava a agenda à mão e por mensagens. Desenvolvi o sistema de agendamento online que organiza esses horários.</p>
      <ul>
        <li>Desenvolvi uma API REST com cerca de 20 rotas, separada em controllers, middlewares e services.</li>
        <li>Modelei o banco PostgreSQL (Supabase) com um índice único que impede dois agendamentos no mesmo horário.</li>
        <li>Implementei autenticação JWT com papéis, login com Google (OAuth 2.0), troca de senha pela Gmail API e sincronização com o Google Calendar.</li>
        <li>Criei um painel para a dona do salão com faturamento, ticket médio e exportação em CSV.</li>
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
      <h3>AutoVagas <sub><sup>(código privado)</sup></sub></h3>
      <p>Criei esta ferramenta para organizar a minha própria busca de emprego, da vaga encontrada até a candidatura.</p>
      <ul>
        <li>Integrei as APIs públicas de vagas da Gupy, do Greenhouse e do Lever, guardando tudo em SQLite.</li>
        <li>Construí uma nota de aderência e filtros por cidade, modelo de trabalho e tipo de contrato.</li>
        <li>Usei a API do Claude com saídas estruturadas (JSON Schema) para analisar cada vaga e gerar um currículo adaptado em DOCX e PDF.</li>
        <li>Automatizei o preenchimento de formulários com Playwright, sempre parando antes do envio para eu revisar.</li>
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
      <h3>Banana Clash <sub><sup>(código privado)</sup></sub></h3>
      <p>Um jogo 3D cooperativo de defesa por ondas, feito em Godot 4. Foi onde mais pratiquei arquitetura, testes e rede.</p>
      <ul>
        <li>Implementei multijogador em rede local, cooperativo e um contra um, e um rival controlado por IA.</li>
        <li>Escrevi o documento de design e coordenei dez personagens, oito tipos de inimigo, um chefe em fases e 25 ondas.</li>
        <li>Criei testes automáticos e um piloto automático que joga partidas inteiras, usado para ajustar o balanceamento.</li>
        <li>Publiquei instaladores para Windows e Linux, com atualização por patches.</li>
      </ul>
      <p>
        <img src="https://img.shields.io/badge/Godot_4-478CBF?logo=godotengine&logoColor=white" />
        <img src="https://img.shields.io/badge/GDScript-355570?logo=godotengine&logoColor=white" />
        <img src="https://img.shields.io/badge/Blender-E87D0D?logo=blender&logoColor=white" />
      </p>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/eullerbatista/radiobot-discord">Rádio Mix FM: bot para Discord</a></h3>
      <p>Um bot que deixa uma rádio tocando ao vivo, 24 horas por dia, nos canais de voz de um servidor do Discord.</p>
      <ul>
        <li>Montei o pipeline de áudio: stream AAC, conversão para PCM 48 kHz com FFmpeg e codificação Opus.</li>
        <li>Implementei reconexão automática e logs para diagnosticar quedas.</li>
        <li>Publiquei em uma VPS Linux com PM2 e documentei o deploy.</li>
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

| Projeto | O que fiz | Tecnologias |
|---|---|---|
| [Sistema de Agendamento Clínico](https://github.com/eullerbatista/projeto_univesp) | Desenvolvi em dupla, no Projeto Integrador I da UNIVESP, uma API REST com CRUD completo e quatro tabelas relacionadas | Node.js · Express · Sequelize · SQLite |
| [Calculadora de IP](https://github.com/eullerbatista/calculadora-ip) | Criei uma calculadora que mostra quantos hosts cabem num endereçamento IP | Node.js · JavaScript |
| [Desafio Target Sistemas](https://github.com/eullerbatista/desafio-targetsistemas) | Resolvi os três exercícios práticos de um processo seletivo | Node.js |
| [REST com ASP.NET 10](https://github.com/eullerbatista/rest-with-asp-net-10-erudio) | Pratiquei a construção de APIs REST em C# | C# · ASP.NET |

## Tecnologias

<p>
  <img src="https://skillicons.dev/icons?i=nodejs,express,js,ts,java,spring,postgres,mysql,sqlite,vue,html,css&perline=12" alt="Linguagens e frameworks" />
</p>
<p>
  <img src="https://skillicons.dev/icons?i=git,github,linux,cs,dotnet,godot,blender,vscode&perline=12" alt="Ferramentas" />
</p>

## Atividade no GitHub

<p>
  <img src="assets/stats.svg" width="49%" alt="Atividade no GitHub" />
  <img src="assets/linguagens.svg" width="49%" alt="Linguagens nos repositórios públicos" />
</p>
