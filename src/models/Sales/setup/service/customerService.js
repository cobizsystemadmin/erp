import { CustomersView } from '@/models/sales/setup/layouts/newCustomer.js';

export function getFormDataSecure(formElement) {
    if (!formElement || !(formElement instanceof HTMLFormElement)) {
        throw new Error('Valid form element required');
    }

    const formData = new FormData(formElement);
    const data = {};

    for (let [key, value] of formData.entries()) {
    if (typeof value === 'string') {
        data[key] = value.trim();
    } else {
        data[key] = value;
    }
    }

    formElement.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    if (cb.name) {
        data[cb.name] = cb.checked;
    }
    });

    formElement.querySelectorAll('input[type="radio"]:checked').forEach(radio => {
        if (radio.name) {
            data[radio.name] = radio.value;
        }
    });
    
    return data;
}