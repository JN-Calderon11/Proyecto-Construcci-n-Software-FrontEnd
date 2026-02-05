
    const formularioUsuario = document.getElementById("registerForm")
    formularioUsuario.addEventListener("submit", function(event){
        event.preventDefault()
        const formulario = new FormData(formularioUsuario)
        const informacion = {
            firstname: formulario.get("firstname"),
            lastname: formulario.get("lastname"),
            email: formulario.get("email"),
            date: formulario.get("date"),
            password: formulario.get("password")
        }

        fetch("http://localhost:8081/api/users",{

            method:"POST",
            headers:{"Content-Type" : "application/json"},
            body:JSON.stringify(informacion)

        }).then(respuesta => respuesta.json()).catch(()=>{console.log("xd")})
        
    })
    
