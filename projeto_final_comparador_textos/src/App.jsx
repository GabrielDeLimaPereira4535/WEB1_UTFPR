
import { useState } from 'react';

// Hooks personalizados
import { useHistorico } from './hooks/useHistorico';
import { useNotificacao } from './hooks/useNotificacao';

// Componentes
import Header from './components/Header';
import Footer from './components/Footer';
import CampoTexto from './components/CampoTexto';
import BotoesAcao from './components/BotoesAcao';
import Resultado from './components/Resultado';
import Historico from './components/Historico';
import Notificacao from './components/Notificacao';
import Anuncio from './components/Anuncio';
import Instrucoes from './components/Instrucoes';

// Funções auxiliares
import { contarTexto } from './utils/contador';
import { calcularDiferencas } from './utils/comparador';

// Serviços
import { buscarExemplos } from './services/exemploService';
import { lerArquivoTexto } from './services/arquivoService';
import { copiarTexto } from './services/clipboardService';

// Estilos
import './App.css';

function App() {

    // Estados da aplicação
    const [texto1, setTexto1] = useState('');
    const [texto2, setTexto2] = useState('');

    const [resultado, setResultado] = useState({
        mensagem: 'As diferenças aparecerão aqui.',
        diferencas: []
    });

    // Hook de histórico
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

    // Hook de notificações
    const {
        notificacao,
        mostrarNotificacao
    } = useNotificacao();

    // Contadores derivados dos estados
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

    // Copia o resultado utilizando o serviço Clipboard
    async function copiarResultado() {

        const conteudo = resultado.mensagem ||
            resultado.diferencas
                .map(item => item.palavra)
                .join(' ');

        try {

            await copiarTexto(conteudo);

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

    // Carrega exemplos utilizando o serviço Fetch
    async function carregarExemplo() {

        setCarregando(true);
        setStatusExemplo('Carregando exemplos...');

        try {

            const { original, modificado } =
                await buscarExemplos();

            setTexto1(original);
            setTexto2(modificado);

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

            setStatusExemplo(
                'Erro ao carregar exemplos.'
            );

        } finally {

            setCarregando(false);
        }
    }

    // Importa arquivos utilizando o serviço File API
    async function importarArquivo(evento, setTexto, setNome) {

        const input = evento.currentTarget;
        const arquivo = input.files[0];

        if (!arquivo) return;

        input.value = '';

        try {

            const { nome, conteudo } =
                await lerArquivoTexto(arquivo);

            setTexto(conteudo);
            setNome('Arquivo importado: ' + nome);

            setStatusExemplo('');

            setResultado({
                mensagem: 'Arquivo importado. Clique em Comparar textos.',
                diferencas: []
            });

        } catch (erro) {

            console.error(erro);

            mostrarNotificacao(
                erro.message || 'Erro ao importar arquivo.',
                true
            );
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
