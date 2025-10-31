document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('pqrForm');
    const steps = document.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    let currentStep = 0;

    // Manejar botones "Siguiente"
    document.querySelectorAll('.btn-siguiente').forEach(button => {
        button.addEventListener('click', () => {
            if (validateStep(currentStep)) {
                nextStep();
            }
        });
    });

    // Manejar botones "Anterior"
    document.querySelectorAll('.btn-anterior').forEach(button => {
        button.addEventListener('click', () => {
            prevStep();
        });
    });

    // Manejar envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        if (validateStep(currentStep)) {
            // Aquí iría la lógica para enviar el formulario
            showSuccessMessage();
        }
    });

    // Validación de cada paso
    function validateStep(step) {
        const currentStepElement = steps[step];
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                showError(field, 'Este campo es requerido');
            } else {
                removeError(field);
            }
        });

        return isValid;
    }

    // Mostrar mensaje de error
    function showError(field, message) {
        removeError(field);
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.style.color = 'var(--error-color)';
        errorDiv.style.fontSize = '0.8rem';
        errorDiv.style.marginTop = '0.3rem';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
        
        // Agregar clase de error al campo
        field.style.borderColor = 'var(--error-color)';
        
        // Animación de shake
        field.style.animation = 'shake 0.5s ease-in-out';
        setTimeout(() => {
            field.style.animation = '';
        }, 500);
    }

    // Remover mensaje de error
    function removeError(field) {
        const errorDiv = field.parentNode.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
        field.style.borderColor = '';
    }

    // Avanzar al siguiente paso
    function nextStep() {
        if (currentStep < steps.length - 1) {
            steps[currentStep].classList.remove('active');
            steps[currentStep + 1].classList.add('active');
            progressSteps[currentStep + 1].classList.add('active');
            currentStep++;

            if (currentStep === 2) {
                updateResumen();
            }
        }
    }

    // Retroceder al paso anterior
    function prevStep() {
        if (currentStep > 0) {
            steps[currentStep].classList.remove('active');
            steps[currentStep - 1].classList.add('active');
            progressSteps[currentStep].classList.remove('active');
            currentStep--;
        }
    }

    // Actualizar el resumen antes de enviar
    function updateResumen() {
        const tipoSolicitud = document.getElementById('tipoSolicitud').value;
        const asunto = document.querySelector('[name="asunto"]').value;
        const descripcion = document.querySelector('[name="descripcion"]').value;

        const resumenHTML = `
            <p><strong>Tipo de Solicitud:</strong> ${tipoSolicitud.charAt(0).toUpperCase() + tipoSolicitud.slice(1)}</p>
            <p><strong>Asunto:</strong> ${asunto}</p>
            <p><strong>Descripción:</strong> ${descripcion}</p>
        `;

        document.getElementById('resumenContenido').innerHTML = resumenHTML;
    }

    // Mostrar mensaje de éxito
    function showSuccessMessage() {
        const container = document.querySelector('.container');
        const successMessage = document.createElement('div');
        successMessage.className = 'success-message';
        successMessage.style.textAlign = 'center';
        successMessage.style.padding = '2rem';
        const tipoSolicitud = document.getElementById('tipoSolicitud').value;
        const mensajeTipo = tipoSolicitud === 'sugerencia' ? 'sugerencia' : 'PQRS';
        successMessage.innerHTML = `
            <div style="color: var(--success-color); font-size: 4rem; margin-bottom: 1rem;">✓</div>
            <h2 style="color: var(--success-color); margin-bottom: 1rem;">¡Solicitud Enviada!</h2>
            <p>Su ${mensajeTipo} ha sido registrada exitosamente. Le contactaremos pronto.</p>
        `;

        // Animación de fade out para el formulario
        form.style.animation = 'fadeOut 0.5s ease-out forwards';
        
        setTimeout(() => {
            // Limpiar el contenido del container
            container.innerHTML = '';
            // Agregar y animar el mensaje de éxito
            container.appendChild(successMessage);
            successMessage.style.animation = 'fadeIn 0.5s ease-out';
        }, 500);
    }

    // Agregar animación de shake
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
        @keyframes fadeOut {
            to { opacity: 0; }
        }
    `;
    document.head.appendChild(style);
});