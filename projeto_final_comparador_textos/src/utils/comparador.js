
export function calcularDiferencas(original, modificado) {

    original = original.trim();
    modificado = modificado.trim();

    if (!original || !modificado) {
        return {
            mensagem: 'Preencha os dois textos.',
            diferencas: []
        };
    }

    if (original === modificado) {
        return {
            mensagem: 'Os textos são iguais!',
            diferencas: []
        };
    }

    const palavras1 = original.split(/\s+/);
    const palavras2 = modificado.split(/\s+/);

    const n = palavras1.length;
    const m = palavras2.length;

    if (n * m > 1000000) {
        return {
            mensagem: 'Textos muito grandes para esta versão.',
            diferencas: []
        };
    }

    const matriz = Array.from(
        { length: n + 1 },
        () => new Array(m + 1).fill(0)
    );

    for (let i = n - 1; i >= 0; i--) {
        for (let j = m - 1; j >= 0; j--) {

            if (palavras1[i] === palavras2[j]) {
                matriz[i][j] = 1 + matriz[i + 1][j + 1];
            } else {
                matriz[i][j] = Math.max(
                    matriz[i + 1][j],
                    matriz[i][j + 1]
                );
            }
        }
    }

    const diferencas = [];

    let i = 0;
    let j = 0;

    while (i < n && j < m) {

        if (palavras1[i] === palavras2[j]) {

            diferencas.push({
                palavra: palavras1[i],
                classe: ''
            });

            i++;
            j++;

        } else if (matriz[i + 1][j] >= matriz[i][j + 1]) {

            diferencas.push({
                palavra: palavras1[i],
                classe: 'removido'
            });

            i++;

        } else {

            diferencas.push({
                palavra: palavras2[j],
                classe: 'adicionado'
            });

            j++;
        }
    }

    while (i < n) {
        diferencas.push({
            palavra: palavras1[i],
            classe: 'removido'
        });

        i++;
    }

    while (j < m) {
        diferencas.push({
            palavra: palavras2[j],
            classe: 'adicionado'
        });

        j++;
    }

    return {
        mensagem: '',
        diferencas
    };
}
