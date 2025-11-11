function sumar(){
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const suma=n1+n2;
    
    //Mostrar resultado en input con .value
    document.getElementById('resultado1').value=suma;
    document.getElementById('btsumar').style.background='blue';

    //Mostrar resultado en etiqueta
    document.getElementById('resultado2').innerText=(`Total: ${suma}`);

    //innerHTML

    document.getElementById('resultado3').innerHTML=(`<h4>Total: ${suma} </h4>`);

    //Alerta ventana emergente

    alert(`Resultado ${suma}`);
}

function dividir(){

    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const division=n1/n2;
    document.getElementById('resultado1').value=division;
}

function restar(){
    
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const restar=n1-n2;
    document.getElementById('resultado1').value=restar;
}

function multiplicacion(){
    
    const n1=parseInt(document.getElementById('n1').value);
    const n2=parseInt(document.getElementById('n2').value);

    const multiplicar=n1*n2;
    document.getElementById('resultado1').value=multiplicar;
}

function calcularEdad(){

    //Declarar las variables
    const fechaNacimiento=new Date(document.getElementById('fechaNacimiento').value);
    const fechaActual=new Date();

    //calcular edad
    let edadCalcular=fechaActual.getFullYear()-fechaNacimiento.getFullYear();

        if(fechaActual.getMonth() < fechaNacimiento.getMonth() ||
        fechaActual.getMonth() == fechaNacimiento.getMonth() &&
        fechaActual.getDay() < fechaNacimiento.getDay())
        {
            edadCalcular--;
    }

    //Mostrar el resultadp
    document.getElementById('resultadoEdad').value=edadCalcular;
}

function calcularPrecio(){
            let valor = parseFloat(document.getElementById('valor').value);
            let cantidad = parseInt(document.getElementById('cantidad').value);
            let subtotal = valor * cantidad;

            let iva = subtotal * 0.19;
            let descuento = subtotal * 0.1;
            let total = subtotal + iva - descuento;

            document.getElementById('subtotal').value = subtotal.toLocaleString();
            document.getElementById('iva').value = iva.toLocaleString();
            document.getElementById('descuento').value = descuento.toLocaleString;
            document.getElementById('total').value = total.toLocaleString();

}

function calcularVenta2(){
    
    let producto=document.getElementById('nombre').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let valor=parseFloat(document.getElementById('valor').value);

    if(producto==""){
        alert("Ingrese un producto. ")
        document.getElementById('nombre').style.borderColor='red';
    }
    else{
        document.getElementById('nombre').style.borderColor='';
    }

    document.getElementById('resultado').style.display='block';

    //crear variable subtotal
    subtotal=cantidad*valor;
    iva=subtotal*0.19;

    document.getElementById('subtotal').value=subtotal.toLocaleString();
    document.getElementById('iva').value=iva.toLocaleString();

    let descuento=0;

    if(subtotal>350000){
        descuento=subtotal*0.22;
    }

    else if(subtotal>200000){
        descuento=subtotal*0.15;
    }

    else if(subtotal>100000){
        descuento=subtotal*0.10;
    }
    else{
        descuento=0;
    }
    document.getElementById('descuento').value=descuento.toLocaleString();
}

function venta3(){


    let producto=document.getElementById('nombre').value;
    let cantidad=parseInt(document.getElementById('cantidad').value);
    let valor=parseFloat(document.getElementById('valor').value);

    if (producto==""){
        alert("Ingrese un producto")
        document.getElementById('nombre').style.borderColor='red';
    }
    else{
        document.getElementById('nombre').style.borderColor='';
    }

    //Crear variable subtotal
    subtotal=cantidad*valor;
    iva=subtotal*0.19;

    let descuento=0;

    if(producto.toLowerCase()=="huevo"){
        iva=0;
    }

    document.getElementById('subtotal').innerText=subtotal.toLocaleString();
    document.getElementById('iva').innerText=iva.toLocaleString();


    if(subtotal>=350000){
        descuento=subtotal*0.22;
    }
  else if(subtotal>=200000){
        descuento=subtotal*0.15;
    }

    if(subtotal>=100000){
        descuento=subtotal*0.1;
    }

    else{
        descuento=0;
    }
    document.getElementById('descuento').innerText=descuento.toLocaleString();

    total=subtotal+iva-descuento;
    document.getElementById('total').innerText=total.toLocaleString();

}