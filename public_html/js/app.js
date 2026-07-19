const { createApp, ref, reactive } = Vue;

createApp({
    setup() {
        // Control de pestañas
        const pestanaActiva = ref('calculo');

      
        // CÁLCULO DE CALIFICACIONES
      
        const nota1 = ref(null);
        const nota2 = ref(null);
        const nota3 = ref(null);
        const asistencia = ref(null);
        const errores = reactive({});
        const resultado = ref(null);

        const validarNota = (valor, campo) => {
            if (valor === null || valor === '' || isNaN(valor)) {
                errores[campo] = 'Este campo es obligatorio.';
                return false;
            }
            if (valor < 10 || valor > 70) {
                errores[campo] = 'La nota debe estar entre 10 y 70.';
                return false;
            }
            delete errores[campo];
            return true;
        };

        const validarAsistencia = (valor) => {
            if (valor === null || valor === '' || isNaN(valor)) {
                errores.asistencia = 'Este campo es obligatorio.';
                return false;
            }
            if (valor < 0 || valor > 100) {
                errores.asistencia = 'La asistencia debe estar entre 0 y 100.';
                return false;
            }
            delete errores.asistencia;
            return true;
        };

        const calcularNotas = () => {
            resultado.value = null;

            // Valida todos los campos
            const v1 = validarNota(nota1.value, 'nota1');
            const v2 = validarNota(nota2.value, 'nota2');
            const v3 = validarNota(nota3.value, 'nota3');
            const v4 = validarAsistencia(asistencia.value);

            if (!v1 || !v2 || !v3 || !v4) {
                return;
            }

            // Calcula el promedio ponderado
            const promedio = (nota1.value * 0.35) + (nota2.value * 0.35) + (nota3.value * 0.30);
            const promedioRedondeado = promedio.toFixed(1);

            // Determina aprobación
            const aprobado = promedio >= 40 && asistencia.value >= 80;

            let mensaje = '';
            if (aprobado) {
                mensaje = 'Cumple con el promedio mínimo (40) y la asistencia mínima (80%).';
            } else if (promedio < 40 && asistencia.value < 80) {
                mensaje = 'No cumple con el promedio mínimo ni con la asistencia mínima.';
            } else if (promedio < 40) {
                mensaje = 'No cumple con el promedio mínimo requerido (40).';
            } else {
                mensaje = 'No cumple con la asistencia mínima requerida (80%).';
            }

            resultado.value = {
                promedio: promedioRedondeado,
                asistencia: asistencia.value,
                aprobado: aprobado,
                mensaje: mensaje
            };
        };

      
        // FORMULARIO DE REGISTRO
     
        const registro = reactive({
            nombre: '',
            correo: '',
            password: '',
            password2: ''
        });
        const erroresReg = reactive({});

        const enviarRegistro = () => {
            // Limpiar errores previos
            Object.keys(erroresReg).forEach(key => delete erroresReg[key]);

            let valido = true;

            // Valida el Nombre ingresado
            if (!registro.nombre.trim()) {
                erroresReg.nombre = 'El nombre es obligatorio.';
                valido = false;
            } else if (registro.nombre.trim().length < 3) {
                erroresReg.nombre = 'El nombre debe tener al menos 3 caracteres.';
                valido = false;
            }

            // Valida el Correo ingresado
            const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!registro.correo.trim()) {
                erroresReg.correo = 'El correo es obligatorio.';
                valido = false;
            } else if (!regexCorreo.test(registro.correo)) {
                erroresReg.correo = 'Ingrese un correo con formato válido (ejemplo@correo.com).';
                valido = false;
            }

            // Valida la Contraseña ingresada
            if (!registro.password) {
                erroresReg.password = 'La contraseña es obligatoria.';
                valido = false;
            } else if (registro.password.length < 6) {
                erroresReg.password = 'La contraseña debe tener al menos 6 caracteres.';
                valido = false;
            }

            // Valida que se Repeta la Contraseña ingresada
            if (!registro.password2) {
                erroresReg.password2 = 'Debe repetir la contraseña.';
                valido = false;
            } else if (registro.password !== registro.password2) {
                erroresReg.password2 = 'Las contraseñas no coinciden.';
                valido = false;
            }

            // Si todo es válido muestra la mensaje y limpia los datos
            if (valido) {
                alert('El registro se ha realizado correctamente');
                registro.nombre = '';
                registro.correo = '';
                registro.password = '';
                registro.password2 = '';
            }
        };

        return {
            pestanaActiva,
            // Pestaña 1
            nota1, nota2, nota3, asistencia,
            errores, resultado,
            calcularNotas,
            // Pestaña 2
            registro, erroresReg,
            enviarRegistro
        };
    }
}).mount('#app');
