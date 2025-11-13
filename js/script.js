function login(){

    event.preventDefault();
    //Crear variables para el usuario
    const usuario='betty';
    const clave= 'betty123';


    //Crear variables de los input del html
    const campousuario=document.getElementById('username').value;
    const campo_clave=document.getElementById('password').value;

    //Validar si el usuario y la clave son iguales

    if(usuario==campousuario&&clave==campo_clave){
        alert("BIENVENIDO✅")

        //Direccionar a la pagina inicio 

        window.location.href='inicio.html';
    }
    else{
        alert("Usuario o contraseña incorrectos✖️")
    }
}
const listado_productos=[];
function saveProduct(){

    //Lista para guardar los productos


    //Crear la variable, producto,cantidad y precio
    const producto=document.getElementById('nombre').value;
    const cantidad=parseInt(document.getElementById('cantidad').value);
    const precio=parseFloat(document.getElementById('precio').value);
    
    //Validar si los campos estan vacios 
    //Si un campo esta en blanco poner fondo rojo del input y mostrar alerta
    if (producto==''|| isNaN(cantidad)||isNaN(precio)){
        alert("Por favor llene todos los datos")
    }
    else{
    //Crear el objeto
    const productos={
        producto:producto,
        cantidad:cantidad,
        precio:precio
    }
    //Agregar el objeto al listado
    listado_productos.push(productos)

    //alert
    alert('Producto agregado exitosamente✅',`${listado_productos['producto']}`);

    //Limpiar formulario .reset funcion con el form no con input

    document.getElementById('productForm').reset();
    }

    mostrarProductos()
}

function mostrarProductos(){
    const tabla=document.getElementById('productTableBody');
    tabla.innerHTML='';

    listado_productos.forEach((pro) => {
        const fila=`
        <tr>
            <td>${pro.producto}</td>
            <td>${pro.cantidad}</td>
            <td>${pro.precio}</td>
        </tr>
        `
        tabla.innerHTML+=fila;
    });
}