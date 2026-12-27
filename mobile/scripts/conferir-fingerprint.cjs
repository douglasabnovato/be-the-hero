// Confere o cálculo inteiro do @expo/fingerprint com o minimatch 11 do `overrides` (ADR-06).
// Roda no fim do `npm test`. Se o minimatch deixar de casar os caminhos, o Expo não avisa:
// ele só passa a ignorar arquivos demais ou de menos. Este teste falha nesses casos.
const fs = require('node:fs')
const path = require('node:path')
const { createFingerprintAsync } = require('@expo/fingerprint')

const raiz = path.join(__dirname, '..')
const pasta = fs.mkdtempSync(path.join(raiz, 'conferir-fingerprint-'))
const nome = path.basename(pasta)

const escrever = (arquivo, texto) => {
  const destino = path.join(pasta, arquivo)
  fs.mkdirSync(path.dirname(destino), { recursive: true })
  fs.writeFileSync(destino, texto)
}

const calcular = async () => {
  const resultado = await createFingerprintAsync(raiz, {
    silent: true,
    extraSources: [{ type: 'dir', filePath: nome, reasons: ['teste'] }],
    ignorePaths: [`${nome}/fora/**/*`],
  })
  const daPasta = resultado.sources.find((s) => s.type === 'dir' && s.filePath === nome)
  const doProjeto = resultado.sources.filter((s) => s !== daPasta && s.hash)
  return { total: resultado.hash, pasta: daPasta?.hash, doProjeto: doProjeto.length }
}

const conferir = (certo, erro) => {
  if (!certo) throw new Error(`fingerprint do Expo: ${erro}`)
}

const rodar = async () => {
  escrever('normal.txt', '1')
  escrever('fora/ignorado.txt', '1') // ignorado pelo ignorePaths acima
  escrever('android/build/ignorado.txt', '1') // ignorado pela lista padrão do Expo
  const antes = await calcular()
  conferir(/^[0-9a-f]{40}$/.test(antes.total), 'o resultado não é um hash')
  conferir(antes.doProjeto > 0, 'nenhum arquivo do projeto entrou no cálculo')
  conferir(antes.pasta, 'a pasta de teste foi ignorada inteira')

  escrever('fora/ignorado.txt', '2')
  escrever('android/build/ignorado.txt', '2')
  const ignorados = await calcular()
  conferir(ignorados.pasta === antes.pasta, 'um arquivo que devia ser ignorado mudou o cálculo')

  escrever('normal.txt', '2')
  const normal = await calcular()
  conferir(normal.pasta !== antes.pasta, 'um arquivo normal mudou e o cálculo não')

  console.log(`fingerprint do Expo conferido: ${antes.doProjeto} fontes do projeto`)
}

rodar()
  .catch((erro) => {
    console.error(erro)
    process.exitCode = 1
  })
  .finally(() => fs.rmSync(pasta, { recursive: true, force: true }))
