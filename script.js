// Инициализация Telegram Web App
let tg = window.Telegram.WebApp;

// Основная инициализация
function initTelegramApp() {
    tg.expand();
    tg.enableClosingConfirmation();
    tg.setHeaderColor('#667eea');
    tg.setBackgroundColor('#667eea');

    console.log('Telegram Web App инициализирован');
}

// Функции приложения
function showAlert() {
    tg.showPopup({
        title: 'Привет! 👋',
        message: 'Это Mini App размещенное на GitHub Pages!',
        buttons: [{type: 'ok'}]
    });
}

function showUserInfo() {
    const user = tg.initDataUnsafe.user;
    const userDataElement = document.getElementById('userData');
    const userDataContent = document.getElementById('userDataContent');

    if (user) {
        const userInfo = {
            id: user.id,
            first_name: user.first_name,
            last_name: user.last_name || 'Не указано',
            username: user.username ? `@${user.username}` : 'Не указан',
            language_code: user.language_code || 'Не указан'
        };

        userDataContent.textContent = JSON.stringify(userInfo, null, 2);
        userDataElement.style.display = 'block';

        tg.showAlert(`Привет, ${user.first_name}! 🎉`);
    } else {
        tg.showAlert('Данные пользователя недоступны');
    }
}

function sendMessage() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();

    if (!message) {
        tg.showAlert('Пожалуйста, введите сообщение');
        return;
    }

    const data = {
        action: 'user_message',
        message: message,
        timestamp: Date.now(),
        platform: 'github_pages',
        user: tg.initDataUnsafe.user || {}
    };

    tg.sendData(JSON.stringify(data));
    tg.showAlert('✅ Сообщение отправлено боту!');

    // Очищаем поле
    messageInput.value = '';
}

function changeTheme() {
    const themes = ['#667eea', '#28a745', '#dc3545', '#fd7e14'];
    const currentBg = tg.backgroundColor;
    const currentIndex = themes.indexOf(currentBg);
    const nextIndex = (currentIndex + 1) % themes.length;
    const newBg = themes[nextIndex];

    tg.setBackgroundColor(newBg);
    tg.setHeaderColor(newBg);
    tg.showAlert('Тема изменена! 🎨');
}

function showConfirm() {
    tg.showPopup({
        title: 'Подтверждение',
        message: 'Вы уверены, что хотите выполнить это действие?',
        buttons: [
            {type: 'ok', id: 'confirm'},
            {type: 'cancel', id: 'cancel'}
        ]
    });

    // Временный обработчик для popupClosed
    const popupHandler = (event) => {
        if (event.button_id === 'confirm') {
            tg.showAlert('Действие подтверждено! 👍');
        }
        tg.offEvent('popupClosed', popupHandler);
    };

    tg.onEvent('popupClosed', popupHandler);
}

// Обработчики событий Telegram
tg.onEvent('viewportChanged', (data) => {
    console.log('Viewport changed:', data);
});

tg.onEvent('themeChanged', () => {
    console.log('Theme changed:', tg.colorScheme);
});

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    initTelegramApp();
    tg.ready();
});