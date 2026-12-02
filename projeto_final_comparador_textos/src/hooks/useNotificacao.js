
import { useState, useEffect } from 'react';

export function useNotificacao() {

    const [notificacao, setNotificacao] =
        useState(null);

    useEffect(() => {

        if (!notificacao) return;

        const tempo = setTimeout(() => {
            setNotificacao(null);
        }, 3000);

        return () => clearTimeout(tempo);

    }, [notificacao]);

    function mostrarNotificacao(mensagem, erro = false) {
        setNotificacao({
            mensagem,
            erro
        });
    }

    return {
        notificacao,
        mostrarNotificacao
    };
}
