import './Button.css'

function Button({titulo,mensagem}) {

    function btnClicar(msg){
        alert(msg);
    }

    return(
        <button onClick={() => btnClicar(mensagem)} className='botao'>{titulo}</button>
    )
}

export default Button