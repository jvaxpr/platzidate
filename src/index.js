// index.js - Archivo principal de platzidate

function getTimestamp() {
    return Date.now();
}

function getLongDate(locale = 'es-ES') {
    return new Date().toLocaleDateString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    });
}

function getLongTime(locale = 'es-ES') {
    return new Date().toLocaleTimeString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    });
}

function getShortDate(locale = 'es-ES') {
    return new Date().toLocaleDateString(locale);
}

function getShortTime(locale = 'es-ES') {
    return new Date().toLocaleTimeString(locale, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
        second: 'numeric',
        timeZoneName: 'short'
    });
}

// Exportar todos los métodos
module.exports = {
    getTimestamp,
    getLongDate,
    getLongTime,
    getShortDate,
    getShortTime
};