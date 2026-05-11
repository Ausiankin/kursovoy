document.addEventListener("DOMContentLoaded", async () => {
    // --- Отображение сообщений ---
    const container = document.getElementById('messages-container');
    let allMessages = [];

    // 1. Загружаем contacts.xml
    try {
        const doc = await loadXML('contacts.xml');
        const nodes = doc.querySelectorAll('message');
        nodes.forEach(msg => {
            allMessages.push({
                id:    msg.getAttribute('id'),
                date:  msg.getAttribute('date'),
                name:  getText(msg, 'name'),
                email: getText(msg, 'email'),
                text:  getText(msg, 'text'),
                isNew: false
            });
        });
    } catch {
        // Если fetch недоступен (file://) — пропускаем
    }

    // 2. Добавляем сообщения из localStorage (с индексом для удаления)
    const stored = getStoredMessages();
    stored.forEach((msg, idx) => {
        allMessages.push({
            id:           msg.getAttribute('id'),
            date:         msg.getAttribute('date'),
            name:         getText(msg, 'name'),
            email:        getText(msg, 'email'),
            text:         getText(msg, 'text'),
            isNew:        true,
            storageIndex: idx
        });
    });

    renderMessages(allMessages, container);

    // --- Обработка формы ---
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', e => {
        e.preventDefault();

        const name  = document.getElementById('formName').value.trim();
        const email = document.getElementById('formEmail').value.trim();
        const text  = document.getElementById('formText').value.trim();

        saveMessage(name, email, text);
        rebuildMessages();

        form.reset();
        const success = document.getElementById('formSuccess');
        success.style.display = 'block';
        setTimeout(() => { success.style.display = 'none'; }, 4000);
    });

    // Глобальный обработчик кнопок удаления
    container.addEventListener('click', e => {
        const btn = e.target.closest('.msg-delete-btn');
        if (!btn) return;
        const idx = parseInt(btn.dataset.storageIndex, 10);
        deleteStoredMessage(idx);
        rebuildMessages();
    });

    async function rebuildMessages() {
        allMessages = [];
        try {
            const doc = await loadXML('contacts.xml');
            doc.querySelectorAll('message').forEach(msg => {
                allMessages.push({
                    id:    msg.getAttribute('id'),
                    date:  msg.getAttribute('date'),
                    name:  getText(msg, 'name'),
                    email: getText(msg, 'email'),
                    text:  getText(msg, 'text'),
                    isNew: false
                });
            });
        } catch {}

        getStoredMessages().forEach((msg, idx) => {
            allMessages.push({
                id:           msg.getAttribute('id'),
                date:         msg.getAttribute('date'),
                name:         getText(msg, 'name'),
                email:        getText(msg, 'email'),
                text:         getText(msg, 'text'),
                isNew:        true,
                storageIndex: idx
            });
        });

        renderMessages(allMessages, container);
    }
});

function deleteStoredMessage(storageIndex) {
    const raw = localStorage.getItem('dreamMessages');
    if (!raw) return;
    const doc = new DOMParser().parseFromString(raw, 'text/xml');
    const msgs = doc.querySelectorAll('message');
    if (msgs[storageIndex]) {
        msgs[storageIndex].remove();
        localStorage.setItem('dreamMessages', new XMLSerializer().serializeToString(doc));
    }
}

function renderMessages(messages, container) {
    if (messages.length === 0) {
        container.innerHTML = '<p style="color:#aaa;text-align:center;">Сообщений пока нет.</p>';
        return;
    }

    container.innerHTML = messages.map(m => `
        <div class="message-card">
            <div class="msg-header">
                <span class="msg-name">
                    ${escapeHTML(m.name)}
                    ${m.isNew ? '<span class="msg-new-badge">новое</span>' : ''}
                </span>
                <div style="display:flex;align-items:center;gap:10px;">
                    <span class="msg-date">${formatDate(m.date)}</span>
                    ${m.isNew ? `<button class="msg-delete-btn" data-storage-index="${m.storageIndex}" title="Удалить сообщение">✕</button>` : ''}
                </div>
            </div>
            <div class="msg-email">📧 ${escapeHTML(m.email)}</div>
            <div class="msg-text">${escapeHTML(m.text)}</div>
        </div>
    `).join('');
}

function formatDate(dateStr) {
    if (!dateStr) return '';
    const [y, m, d] = dateStr.split('-');
    return `${d}.${m}.${y}`;
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
