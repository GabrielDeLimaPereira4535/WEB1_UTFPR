import { useState } from 'react';
import { useHistorico } from './hooks/useHistorico';
import { useNotificacao } from './hooks/useNotificacao';
import Header from './components/Header';
import Footer from './components/Footer';
import CampoTexto from './components/CampoTexto';
import BotoesAcao from './components/BotoesAcao';
import Resultado from './components/Resultado';
import Historico from './components/Historico';
import Notificacao from './components/Notificacao';
import Anuncio from './components/Anuncio';
import Instrucoes from './components/Instrucoes';
import './App.css';
import { contarTexto } from './utils/contador';
import { calcularDiferencas } from './utils/comparador';

const TAMANHO_MAXIMO = 1024 * 1024;

function App() {

    // Estados da aplicação
    const [texto1, setTexto1] = useState('');
    const [texto2, setTexto2] = useState('');

    const [resultado, setResultado] = useState({
        mensagem: 'As diferenças aparecerão aqui.',
        diferencas: []
    });

    const {
        historico,
        salvarComparacao,
        excluirComparacao,
        limparHistorico
    } = useHistorico();

    const [nomeArquivo1, setNomeArquivo1] =
        useState('Nenhum arquivo selecionado.');

    const [nomeArquivo2, setNomeArquivo2] =
        useState('Nenhum arquivo selecionado.');

    const [statusExemplo, setStatusExemplo] = useState('');
    const [carregando, setCarregando] = useState(false);
    const {
        notificacao,
        mostrarNotificacao
    } = useNotificacao();

    const contador1 = contarTexto(texto1);
    const contador2 = contarTexto(texto2);

    // Compara os textos
    function compararTextos() {

        const comparacao = calcularDiferencas(
            texto1,
            texto2
        );

        setResultado(comparacao);

        if (comparacao.diferencas.length === 0) {
            return;
        }

        salvarComparacao(texto1, texto2);
    }


    // Limpa os campos
    function limparTextos() {

        setTexto1('');
        setTexto2('');

        setNomeArquivo1('Nenhum arquivo selecionado.');
        setNomeArquivo2('Nenhum arquivo selecionado.');

        setStatusExemplo('');

        setResultado({
            mensagem: 'As diferenças aparecerão aqui.',
            diferencas: []
        });
    }

    // Clipboard API
    async function copiarResultado() {

        const conteudo = resultado.mensagem ||
            resultado.diferencas
                .map(item => item.palavra)
                .join(' ');

        try {
            await navigator.clipboard.writeText(conteudo);

            mostrarNotificacao(
                '✓ Resultado copiado para a área de transferência!'
            );

        } catch (erro) {

            console.error(erro);

            mostrarNotificacao(
                'Não foi possível copiar o resultado.',
                true
            );
        }
    }

    // Recupera uma comparação do histórico
    function recuperarComparacao(comparacao) {

        setTexto1(comparacao.textoOriginal);
        setTexto2(comparacao.textoModificado);

        setNomeArquivo1('Nenhum arquivo selecionado.');
        setNomeArquivo2('Nenhum arquivo selecionado.');

        setStatusExemplo('');

        setResultado(
            calcularDiferencas(
                comparacao.textoOriginal,
                comparacao.textoModificado
            )
        );

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    // Busca arquivos JSON
    async function buscarExemplo(caminho) {

        const resposta = await fetch(caminho);

        if (!resposta.ok) {
            throw new Error(
                'Erro HTTP: ' + resposta.status
            );
        }

        const dados = await resposta.json();

        if (typeof dados.texto !== 'string') {
            throw new Error('Formato JSON inválido.');
        }

        return dados;
    }

    // Carrega os exemplos simultaneamente
    async function carregarExemplo() {

        setCarregando(true);
        setStatusExemplo('Carregando exemplos...');

        try {

            const base = import.meta.env.BASE_URL;

            const [original, modificado] =
                await Promise.all([
                    buscarExemplo(
                        base + 'dados/exemplo-original.json'
                    ),
                    buscarExemplo(
                        base + 'dados/exemplo-modificado.json'
                    )
                ]);

            setTexto1(original.texto);
            setTexto2(modificado.texto);

            setNomeArquivo1('Nenhum arquivo selecionado.');
            setNomeArquivo2('Nenhum arquivo selecionado.');

            setResultado({
                mensagem: 'Exemplo carregado. Clique em Comparar textos.',
                diferencas: []
            });

            setStatusExemplo(
                'Exemplos carregados com sucesso!'
            );

        } catch (erro) {

            console.error(erro);
            setStatusExemplo('Erro ao carregar exemplos.');

        } finally {

            setCarregando(false);
        }
    }

    // File API
    async function importarArquivo(evento, setTexto, setNome) {

        const input = evento.currentTarget;
        const arquivo = input.files[0];

        if (!arquivo) return;

        input.value = '';

        if (!arquivo.name.toLowerCase().endsWith('.txt')) {

            mostrarNotificacao(
                'Selecione apenas arquivos .txt.',
                true
            );

            return;
        }

        if (arquivo.size > TAMANHO_MAXIMO) {

            mostrarNotificacao(
                'O arquivo deve ter no máximo 1 MB.',
                true
            );

            return;
        }

        try {

            setNome('Importando arquivo...');

            const conteudo = await arquivo.text();

            setTexto(conteudo);
            setNome('Arquivo importado: ' + arquivo.name);

            setStatusExemplo('');

            setResultado({
                mensagem: 'Arquivo importado. Clique em Comparar textos.',
                diferencas: []
            });

        } catch (erro) {

            console.error(erro);
            setNome('Erro ao importar arquivo.');
        }
    }

    // Interface organizada em componentes
    return (
        <>
            <Header />

            <main>

                <section className="ferramenta">

                    <h2>Compare seus textos</h2>

                    <div className="campos">

                        <CampoTexto
                            id={1}
                            titulo="Texto original"
                            texto={texto1}
                            placeholder="Digite, cole ou importe o primeiro texto..."
                            contador={contador1}
                            nomeArquivo={nomeArquivo1}
                            onAlterarTexto={setTexto1}
                            onImportarArquivo={evento =>
                                importarArquivo(
                                    evento,
                                    setTexto1,
                                    setNomeArquivo1
                                )
                            }
                        />

                        <CampoTexto
                            id={2}
                            titulo="Texto modificado"
                            texto={texto2}
                            placeholder="Digite, cole ou importe o segundo texto..."
                            contador={contador2}
                            nomeArquivo={nomeArquivo2}
                            onAlterarTexto={setTexto2}
                            onImportarArquivo={evento =>
                                importarArquivo(
                                    evento,
                                    setTexto2,
                                    setNomeArquivo2
                                )
                            }
                        />

                    </div>

                    <BotoesAcao
                        onComparar={compararTextos}
                        onLimpar={limparTextos}
                        onCarregarExemplo={carregarExemplo}
                        carregando={carregando}
                    />

                    <p id="statusExemplo" role="status">
                        {statusExemplo}
                    </p>

                    <section className="resultado">

                        <Resultado
                            resultado={resultado}
                            onCopiar={copiarResultado}
                        />

                        <Notificacao
                            notificacao={notificacao}
                        />

                        <Historico
                            historico={historico}
                            onRecuperar={recuperarComparacao}
                            onExcluir={excluirComparacao}
                            onLimpar={limparHistorico}
                        />

                    </section>

                </section>

                <Anuncio />

            </main>

            <Instrucoes />

            <Footer />
        </>
    );
}

export default App;