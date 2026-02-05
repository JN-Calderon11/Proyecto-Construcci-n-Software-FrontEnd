// Simulación del usuario logueado
const currentUser = "Estudiante123";

// Función para obtener la hora actual formato HH:MM AM/PM
function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

// 1. Lógica para enviar el POST PRINCIPAL (desde la barra inferior)
function sendMainPost() {
    const input = document.getElementById('main-input');
    const text = input.value.trim();

    if (text === "") return; // No enviar si está vacío

    const postsList = document.getElementById('posts-list');
    
    // Crear el elemento HTML del post
    const newPost = createPostElement(currentUser, text, getCurrentTime());
    
    // Agregarlo al final de la lista
    postsList.appendChild(newPost);
    
    // Limpiar input y hacer scroll al fondo
    input.value = "";
    window.scrollTo(0, document.body.scrollHeight);
}

// 2. Función auxiliar para crear el HTML de un post (o respuesta)
function createPostElement(user, text, time, isReply = false) {
    const div = document.createElement('div');
    // Si es respuesta, agregamos la clase .post-reply para que se tabule
    div.classList.add('post-card');
    if (isReply) {
        div.classList.add('post-reply');
    }

    div.innerHTML = `
        <div class="post-header">
            <span class="author">${user}</span>
            <span class="time">${time}</span>
        </div>
        <div class="post-content">${text}</div>
        <button class="btn-reply" onclick="showReplyInput(this)">Responder</button>
        <div class="replies-container"></div> `;
    return div;
}

// 3. Lógica para mostrar el input de RESPUESTA
function showReplyInput(buttonElement) {
    // Evitar abrir múltiples cajas de respuesta en el mismo post
    const postCard = buttonElement.parentElement;
    if (postCard.querySelector('.reply-input-box')) return;

    const inputBox = document.createElement('div');
    inputBox.classList.add('reply-input-box');
    
    inputBox.innerHTML = `
        <input type="text" placeholder="Escribe tu respuesta..." />
        <button id="btn-send-reply" style="background:#0079d3; color:white; border:none; border-radius:50%; width:30px; height:30px; cursor:pointer;">
            <i class="fa-solid fa-paper-plane"></i>
        </button>
    `;

    // Insertar la cajita de respuesta después del botón "Responder"
    postCard.appendChild(inputBox);
    
    // Enfocar el input
    const input = inputBox.querySelector('input');
    input.focus();

    // Evento para enviar la respuesta
    const sendBtn = inputBox.querySelector('button');
    sendBtn.onclick = () => {
        const replyText = input.value.trim();
        if (replyText !== "") {
            // Crear la respuesta visualmente
            const replyPost = createPostElement(currentUser, replyText, getCurrentTime(), true);
            
            // Insertar la respuesta justo debajo del post padre
            // Ojo: Si quieres anidación infinita, lo agregas al 'replies-container'
            // Si quieres solo un nivel de indentación visual, lo agregas después del post padre
            
            // Opción A: Anidación visual simple (debajo del post padre)
            postCard.after(replyPost); 
            
            // Eliminar la cajita de input
            inputBox.remove();
        }
    };
}

// Permitir enviar con la tecla Enter en el input principal
document.getElementById('main-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        sendMainPost();
    }
});