const API_KEY = 'EYQZECH333K39TP7NLQTPHJR9';
const BASE_URL = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function searchWeather(city) {
    if (!city) {
        console.warn('Город не указан');
        return;
    }

    const container = document.querySelector('.weather-container');
    if (!container) {
        console.error('Элемент .weather-container не найден');
        return;
    }

    container.innerHTML = '<div class="loading">Загрузка данных о погоде...</div>';

    try {
        const weatherUrl = `${BASE_URL}${encodeURIComponent(city)}?unitGroup=metric&key=${API_KEY}&contentType=json&lang=ru`;
        console.log('Отправляем запрос:', weatherUrl);

        const response = await fetch(weatherUrl);

        if (!response.ok) {
            throw new Error(`Ошибка сервера: ${response.status}`);
        }

        const data = await response.json();
        console.log('Данные получены:', data);

        if (!data.days || !Array.isArray(data.days) || data.days.length === 0) {
            container.innerHTML = '<div class="error">Нет данных о погоде для этого города</div>';
            return;
        }

        displayWeather(data.days);
    } catch (error) {
        console.error('Ошибка загрузки погоды:', error);
        container.innerHTML = `<div class="error">Ошибка: ${error.message}</div>`;
    }
}

function displayWeather(days) {
    const container = document.querySelector('.weather-container');
    if (!container) return;

    container.innerHTML = ''; 

    days.slice(0, 7).forEach((day, index) => {
        const card = document.createElement('div');
        card.className = 'weather-card';

        const date = new Date(day.datetime).toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short'
        });

        const icon = getWeatherIcon(day.icon || 'default');

        card.innerHTML = `
            <div class="card-header">
                <h3>${date}</h3>
                <div class="weather-icon">${icon}</div>
            </div>
            <div class="temp">${Math.round(day.temp || 0)}°C</div>
            <div class="desc">${day.conditions || 'Нет данных'}</div>
            <div class="details">
                <div>Днём: ${Math.round(day.tempmax || 0)}°C</div>
                <div>Ночью: ${Math.round(day.tempmin || 0)}°C</div>
            </div>
        `;
        container.appendChild(card);
    });
}

function getWeatherIcon(iconCode) {
    const icons = {
        'clear-day': '☀️',
        'clear-night': '🌙',
        'partly-cloudy-day': '⛅',
        'partly-cloudy-night': '☁️🌙',
        'cloudy': '☁️',
        'rain': '🌧️',
        'snow': '❄️',
        'fog': '🌫',
        'wind': '💨',
        'default': '☁️'
    };
    return icons[iconCode] || icons['default'];
}

document.addEventListener('DOMContentLoaded', () => {
    console.log('Страница загружена, ожидаем ввода пользователя');

    const searchBtn = document.querySelector('.search-button');
    const searchInput = document.querySelector('.search-input');

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                searchWeather(query);
            } else {
                alert('Пожалуйста, введите название города');
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = searchInput.value.trim();
                if (query) searchWeather(query);
            }
        });
    }
});