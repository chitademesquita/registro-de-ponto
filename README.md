# registro-de-ponto

App de registro de ponto (PWA), instalável no Android e com uso sem internet. Cada pessoa cadastra a própria escala, e nada sai do celular dela.

**Os registros ficam só no celular. Nunca envie cópias de segurança nem relatórios para este repositório: ele é público.**

## Atualizar o app
1. Altere os arquivos.
2. Mude o número em `versao.js`. Sem isso, o celular continua na versão antiga.
3. Envie para a branch `main`. O GitHub Pages publica sozinho.

Não mude o nome do repositório, do usuário, nem do banco em `armazem.js`: os registros já gravados deixariam de aparecer.

## Arquivos
- `index.html`: telas e regras (cadastro da escala, tolerância de 5 min, almoço de 1h, período do dia 16 ao 15)
- `armazem.js`: banco de dados no celular (registros e cadastro)
- `relatorio.js`: relatório do período em PDF (usa a biblioteca jsPDF, licença MIT, em `bibliotecas/`)
- `sw.js` e `versao.js`: uso sem internet e atualização
- `manifest.webmanifest`, `icones/`, `fontes/`: instalação e aparência (fonte Barlow, licença OFL)
