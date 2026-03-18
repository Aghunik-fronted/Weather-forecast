const API_KEY = '9TAD6VAYEKSK2DNVFWP22QADP'; 
const LOCATION = 'Kursk';
const BASE_URL = 'https://weather.visualcrossing.com';

async function getWeatherData() {
    const url = `${BASE_URL}${LOCATION}?unitGroup=metric&key=${API_KEY}&contentType=json&lang=ru`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`Ошибка: ${response.status}`);
        
        const data = await response.json();
        // Данные текущей погоды лежат в currentConditions
        updateUI(data.currentConditions);
    } catch (err) {
        console.error('Ошибка при получении данных:', err);
        document.querySelector('.description').textContent = 'Ошибка загрузки';
    }
}

function updateUI(current) {
    // Находим элементы по вашим классам из HTML
    const tempElement = document.querySelector('.temp-value');
    const descElement = document.querySelector('.description');
    const humidityElement = document.querySelector('.humidity-value');
    const windElement = document.querySelector('.wind-value');

    if (tempElement) tempElement.textContent = Math.round(current.temp);
    if (descElement) descElement.textContent = current.conditions;
    if (humidityElement) humidityElement.textContent = Math.round(current.humidity);
    if (windElement) windElement.textContent = Math.round(current.windspeed);
}

// Слушатель на вашу кнопку .update-btn
const updateBtn = document.querySelector('.update-btn');
if (updateBtn) {
    updateBtn.addEventListener('click', getWeatherData);
}

// Запуск при загрузке
getWeatherData();