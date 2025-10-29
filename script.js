const wordValues = {
     "urgente": 10,"inmediatamente": 10, "ahora": 10,  "expira": 10, "suspensión": 10,"cierre": 10,  "último aviso": 10, "obligatorio": 10, "revisa": 10,
    "actúa": 10,"detalles": 10, "haz clic": 10, "click aquí": 10, "clic": 10,  "acción requerida": 10, "limitado": 10,"ilimitado": 10, "a tiempo": 10,  "hoy": 10,
    "no espere más": 10,"banco": 10,"contraseña": 10,"password": 10, "cuenta": 10, "verificar": 10, "alerta": 10, "seguridad": 10, "iniciar sesión": 10,  "accede ahora": 10,
    "confirmar": 10, "actualizar": 10, "error": 10, "suspencion": 10, "revisión": 10,  "usuario": 10, "credenciales": 10, "autenticación": 10, "datos sensibles": 10,
    "datos": 10, "confidencial": 10, "bloqueado": 10,  "restablecer": 10,  "vulnerabilidad": 10, "sospechosa": 10,  "fraude": 10,  "inseguro": 10, "actividad": 10, "archivo adjunto": 10,
    "copia de seguridad": 10, "tú clave": 10, "dinero": 10, "gratis": 10, "gratuito": 10,  "free": 10, "oferta": 10, "offer": 10, "ganar": 10, "premio": 10, "recompensa": 10,
    "descuento": 10,"regalo": 10, "ilimitado": 10, "bono": 10,"retiro": 10,"transferencia": 10,  "factura": 10, "pago": 10,
    "deuda": 10, "crédito": 10, "inversión": 10, "cheque": 10, "impuestos": 10, "devolución": 10, "financiera": 10, "millones": 10,
    "costo cero": 10, "riesgo": 10, "garantizado": 10, "sin costo": 10,   "sin compromiso": 10, "administrador": 10,"sistema": 10,
    "departamento": 10, "soporte": 10, "equipo": 10, "asistencia": 10, "legal": 10, "oficial": 10, "proceso": 10, "notificación": 10,   "jefe": 10,
    "recursos humanos": 10, "rh": 10, "gobierno": 10,  "agencia": 10,"correo electrónico": 10, "documentación": 10, "virus": 10, "malware": 10,  "troyano": 10,
    "ransomware": 10, "spyware": 10, "detectado": 10,  "desactivado": 10,  "escaneo": 10,  "servidor": 10, "dispositivo": 10,
    "iphone": 10,  "samsung": 10, "android": 10,   "amazon": 10, "google": 10, "microsoft": 10, "apple": 10,   "participar": 8,   "encuesta": 8,  "formulario": 8,"clickea": 8,
    "código": 8, "link": 8, "enlace": 8,  "mensaje": 8, "directo": 8, "acceso": 8,
    "descargar": 8,  "archivo": 8,  "zip": 8,  "pdf": 8,  "doc": 8, "datos adjuntos": 8,  "adjunto": 8,  "problema": 8,
    "solución": 8, "información": 8,"mantente informado": 8,  "contacto": 8, "atención": 8, "te has perdido": 8,
    "oportunidad": 5, "chance": 5, "membresía": 5, "premium": 5, "participa": 5, "ganadores": 5,  "apuesta": 5, "sorteo": 5,"suplantación": 5,
    "vacaciones": 5,"increíble": 5, "exclusivo": 5,"promoción": 5,"éxito": 5, "negocio": 5, "ingresos": 5,
    "rápido": 5,  "mejor precio": 5, "oferta exclusiva": 5,  "compra": 5,  "venta": 5, "regístrate": 5,  "prueba": 5, "beneficios": 5, "descubra": 5,
    "secreto": 5, "revelado": 5, "recibe": 5, "puedes": 5,"iphone" : 4, "llame": 10 , "escriba": 10, "mensaje de texto":10,
};

document.getElementById("processButton").addEventListener("click", function() {
    const inputText = document.getElementById("messageInput").value;
    const wordsArray = inputText.split(/\s+/);
    const frequency = {};
    let totalScore = 0;

    wordsArray.forEach(word => {
        word = word.toLowerCase();
        
        if (wordValues[word]) {
            frequency[word] = (frequency[word] || 0) + 1;
            totalScore += wordValues[word];
        }
    });

    const outputDiv = document.getElementById("output");
    outputDiv.innerHTML = '';
    
    for (const [word, count] of Object.entries(frequency)) {
        const value = wordValues[word];
        outputDiv.innerHTML += `Palabra: ${word} | Repeticiones: ${count} | Valor: ${value} <br>`;
    }

    outputDiv.innerHTML += '<hr>';
    outputDiv.innerHTML += `<strong>Puntaje Total de Riesgo: ${totalScore}</strong><br><br>`;

    if (totalScore > 49) {
        outputDiv.innerHTML += '<span style="color: red; font-weight: bold;"> ¡ALERTA DE RIESGO! Este archivo/texto posiblemente sea phishing.</span>';
    } else {
        outputDiv.innerHTML += '<span style="color: green;">Riesgo bajo detectado.</span>';
    }
});

document.getElementById("clearInputButton").addEventListener("click", function() {
  
    document.getElementById("messageInput").value = '';
});

document.getElementById("resetButton").addEventListener("click", function() {
    document.getElementById("messageInput").value = '';
    document.getElementById("output").innerHTML = '';
});
