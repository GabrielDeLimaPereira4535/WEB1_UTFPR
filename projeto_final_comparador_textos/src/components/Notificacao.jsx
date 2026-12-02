
export default function Notificacao({ notificacao }) {
    return (
        <div
            className={
                notificacao
                    ? 'notificacao mostrar'
                    : 'notificacao'
            }
            role="status"
            aria-live="polite"
            style={{
                backgroundColor: notificacao?.erro
                    ? '#dc2626'
                    : '#16a34a'
            }}
        >
            {notificacao?.mensagem}
        </div>
    );
}
