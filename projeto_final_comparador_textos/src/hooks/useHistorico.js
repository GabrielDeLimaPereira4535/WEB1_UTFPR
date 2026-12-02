
import { useState, useEffect } from 'react';

const CHAVE_HISTORICO = 'historicoComparacoes';
const LIMITE_HISTORICO = 5;

function obterHistorico() {
    try {
        const dados = localStorage.getItem(CHAVE_HISTORICO);
        const historico = dados ? JSON.parse(dados) : [];

        return Array.isArray(historico)
            ? historico.slice(0, LIMITE_HISTORICO)
            : [];

    } catch (erro) {
        console.error('Erro ao recuperar histórico:', erro);
        return [];
    }
}

export function useHistorico() {

    const [historico, setHistorico] =
        useState(obterHistorico);

    // Persiste o histórico sempre que ele mudar
    useEffect(() => {
        try {
            localStorage.setItem(
                CHAVE_HISTORICO,
                JSON.stringify(historico)
            );

        } catch (erro) {
            console.error('Erro ao salvar histórico:', erro);
        }
    }, [historico]);

    function salvarComparacao(original, modificado) {

        const novaComparacao = {
            id: Date.now() + '-' + Math.random(),
            textoOriginal: original.trim(),
            textoModificado: modificado.trim(),
            data: new Date().toLocaleString('pt-BR')
        };

        setHistorico(anterior =>
            [novaComparacao, ...anterior]
                .slice(0, LIMITE_HISTORICO)
        );
    }

    function excluirComparacao(id) {
        setHistorico(anterior =>
            anterior.filter(item => item.id !== id)
        );
    }

    function limparHistorico() {
        if (window.confirm(
            'Deseja realmente apagar todo o histórico?'
        )) {
            setHistorico([]);
        }
    }

    return {
        historico,
        salvarComparacao,
        excluirComparacao,
        limparHistorico
    };
}
