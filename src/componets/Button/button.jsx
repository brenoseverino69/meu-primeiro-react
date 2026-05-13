import './Button.css';

function Button({ titulo, mensagem, desabilitado }) {

    function btnClicar(mensagem) {
        alert(mensagem)
    }
    return (
        <button 
            className={`botao ${desabilitado ? 'botao-desabilitado' : ''}`}
            disabled={desabilitado}
            onClick={() => btnClicar(mensagem)}
        >
            {titulo} -{desabilitado} - {typeof desabilitado}
        </button>
    )
}
export default Button;