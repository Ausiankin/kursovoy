// Утилиты для работы с XML

async function loadXML(url) {
    const res = await fetch(url);
    const text = await res.text();
    return new DOMParser().parseFromString(text, 'text/xml');
}

function getText(el, tag) {
    const node = el.querySelector(tag);
    return node ? node.textContent.trim() : '';
}

function starsHTML(rating) {
    const n = Math.max(0, Math.min(5, parseInt(rating) || 0));
    return '★'.repeat(n) + '☆'.repeat(5 - n);
}

// Получить сообщения из localStorage (хранятся как XML-строка)
function getStoredMessages() {
    const raw = localStorage.getItem('dreamMessages');
    if (!raw) return [];
    try {
        const doc = new DOMParser().parseFromString(raw, 'text/xml');
        return Array.from(doc.querySelectorAll('message'));
    } catch {
        return [];
    }
}

// Сохранить новое сообщение в localStorage как XML
function saveMessage(name, email, text) {
    const raw = localStorage.getItem('dreamMessages');
    let doc;
    if (raw) {
        doc = new DOMParser().parseFromString(raw, 'text/xml');
    } else {
        doc = new DOMParser().parseFromString(
            '<?xml version="1.0" encoding="UTF-8"?><messages></messages>',
            'text/xml'
        );
    }

    const existing = doc.querySelectorAll('message');
    const nextId = existing.length + 1;
    const today = new Date().toISOString().slice(0, 10);

    const msg = doc.createElement('message');
    msg.setAttribute('id', nextId);
    msg.setAttribute('date', today);

    const nameEl = doc.createElement('name');
    nameEl.textContent = name;
    const emailEl = doc.createElement('email');
    emailEl.textContent = email;
    const textEl = doc.createElement('text');
    textEl.textContent = text;

    msg.appendChild(nameEl);
    msg.appendChild(emailEl);
    msg.appendChild(textEl);
    doc.querySelector('messages').appendChild(msg);

    const serializer = new XMLSerializer();
    localStorage.setItem('dreamMessages', serializer.serializeToString(doc));
}
