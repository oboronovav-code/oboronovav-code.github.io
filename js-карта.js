const map = L.map('map').setView([50.4501, 30.5234], 12);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '© OpenStreetMap'
}).addTo(map);

const trashBinsData = [
   { id: 'stop-1', district: 'shevchenkivskyi', title: 'Галицька площа', fillLevel: 20, coords: [50.4480, 30.4900] },
    { id: 'stop-2', district: 'shevchenkivskyi', title: 'Старовокзальна', fillLevel: 50, coords: [50.4450, 30.4850] },
    { id: 'stop-3', district: 'shevchenkivskyi', title: 'м. Університет', fillLevel: 10, coords: [50.4440, 30.5090] },
    { id: 'stop-4', district: 'shevchenkivskyi', title: 'м. Золоті ворота', fillLevel: 85, coords: [50.4485, 30.5130] },
    { id: 'stop-5', district: 'shevchenkivskyi', title: "м. Лук'янівська", fillLevel: 'none', coords: [50.4630, 30.4840] },
    { id: 'stop-6', district: 'shevchenkivskyi', title: 'Львівська площа', fillLevel: 40, coords: [50.4530, 30.5100] },
    { id: 'stop-7', district: 'shevchenkivskyi', title: 'Історичний музей', fillLevel: 65, coords: [50.4570, 30.5150] },

    { id: 'stop-8', district: 'solomianskyi', title: 'Просп. Академіка Корольова', fillLevel: 10, coords: [50.4200, 30.4000] },
    { id: 'stop-9', district: 'solomianskyi', title: 'Михайлівська Борщагівка', fillLevel: 85, coords: [50.4100, 30.3900] },
    { id: 'stop-10', district: 'solomianskyi', title: 'Івана Дзюби', fillLevel: 'none', coords: [50.4300, 30.4200] },
    { id: 'stop-11', district: 'solomianskyi', title: "Солом'янська площа", fillLevel: 30, coords: [50.4330, 30.4630] },
    { id: 'stop-12', district: 'solomianskyi', title: 'м. Вокзальна', fillLevel: 95, coords: [50.4410, 30.4880] },
    { id: 'stop-13', district: 'solomianskyi', title: 'Караваєві Дачі', fillLevel: 55, coords: [50.4350, 30.4460] },
    { id: 'stop-14', district: 'solomianskyi', title: "Сім'ї Сосніних", fillLevel: 25, coords: [50.4260, 30.3980] },

    { id: 'stop-15', district: 'holosiivskyi', title: 'Голосіївська площа', fillLevel: 90, coords: [50.3950, 30.5150] },
    { id: 'stop-16', district: 'holosiivskyi', title: 'м. Деміївська', fillLevel: 30, coords: [50.4030, 30.5200] },
    { id: 'stop-17', district: 'holosiivskyi', title: 'м. Голосіївська', fillLevel: 15, coords: [50.3940, 30.5130] },
    { id: 'stop-18', district: 'holosiivskyi', title: 'м. Виставковий центр', fillLevel: 70, coords: [50.3780, 30.4780] },
    { id: 'stop-19', district: 'holosiivskyi', title: 'м. Іподром', fillLevel: 40, coords: [50.3720, 30.4670] },
    { id: 'stop-20', district: 'holosiivskyi', title: 'м. Либідська', fillLevel: 88, coords: [50.4180, 30.5230] },
    { id: 'stop-21', district: 'holosiivskyi', title: 'Саперна Слобідка', fillLevel: 20, coords: [50.4090, 30.5360] },

    { id: 'stop-22', district: 'pecherskyi', title: 'Палац Спорту', fillLevel: 75, coords: [50.4380, 30.5220] },
    { id: 'stop-23', district: 'pecherskyi', title: 'м. Кловська', fillLevel: 15, coords: [50.4390, 30.5330] },
    { id: 'stop-24', district: 'pecherskyi', title: 'м. Печерська', fillLevel: 50, coords: [50.4270, 30.5390] },
    { id: 'stop-25', district: 'pecherskyi', title: 'м. Арсенальна', fillLevel: 90, coords: [50.4460, 30.5430] },
    { id: 'stop-26', district: 'pecherskyi', title: 'м. Палац "Україна"', fillLevel: 35, coords: [50.4210, 30.5220] },
    { id: 'stop-27', district: 'pecherskyi', title: 'Площа Українських Героїв', fillLevel: 60, coords: [50.4400, 30.5160] },
    { id: 'stop-28', district: 'pecherskyi', title: 'Кловський узвіз', fillLevel: 10, coords: [50.4420, 30.5310] },

    { id: 'stop-29', district: 'podilskyi', title: 'Контрактова площа', fillLevel: 88, coords: [50.4630, 30.5160] },
    { id: 'stop-30', district: 'podilskyi', title: 'м. Тараса Шевченка', fillLevel: 40, coords: [50.4710, 30.5030] },
    { id: 'stop-31', district: 'podilskyi', title: 'Поштова площа', fillLevel: 70, coords: [50.4550, 30.5270] },
    { id: 'stop-32', district: 'podilskyi', title: 'Житній ринок', fillLevel: 85, coords: [50.4660, 30.5140] },
    { id: 'stop-33', district: 'podilskyi', title: 'Виноградар (просп. Правди)', fillLevel: 25, coords: [50.5040, 30.4140] },
    { id: 'stop-34', district: 'podilskyi', title: 'Вул. Кирилівська', fillLevel: 45, coords: [50.4810, 30.4800] },
    { id: 'stop-35', district: 'podilskyi', title: 'Куренівський парк', fillLevel: 15, coords: [50.4900, 30.4720] },

    { id: 'stop-36', district: 'darnytskyi', title: 'м. Позняки', fillLevel: 60, coords: [50.3960, 30.6270] },
    { id: 'stop-37', district: 'darnytskyi', title: 'м. Осокорки', fillLevel: 10, coords: [50.3940, 30.6130] },
    { id: 'stop-38', district: 'darnytskyi', title: 'м. Харківська', fillLevel: 80, coords: [50.4030, 30.6550] },
    { id: 'stop-39', district: 'darnytskyi', title: 'м. Вирлиця', fillLevel: 30, coords: [50.4030, 30.6690] },
    { id: 'stop-40', district: 'darnytskyi', title: 'Дарницький вокзал', fillLevel: 92, coords: [50.4210, 30.6620] },
    { id: 'stop-41', district: 'darnytskyi', title: 'Просп. Петра Григоренка', fillLevel: 45, coords: [50.3900, 30.6230] },
    { id: 'stop-42', district: 'darnytskyi', title: 'Вул. Анни Ахматової', fillLevel: 15, coords: [50.3970, 30.6150] },

    { id: 'stop-43', district: 'dniprovskyi', title: 'м. Лівобережна', fillLevel: 95, coords: [50.4490, 30.5930] },
    { id: 'stop-44', district: 'dniprovskyi', title: 'Гідропарк', fillLevel: 5, coords: [50.4460, 30.5780] },
    { id: 'stop-45', district: 'dniprovskyi', title: 'м. Дарниця', fillLevel: 82, coords: [50.4550, 30.6090] },
    { id: 'stop-46', district: 'dniprovskyi', title: 'м. Чернігівська', fillLevel: 70, coords: [50.4580, 30.6320] },
    { id: 'stop-47', district: 'dniprovskyi', title: 'Русанівка', fillLevel: 35, coords: [50.4350, 30.6020] },
    { id: 'stop-48', district: 'dniprovskyi', title: 'Воскресенка', fillLevel: 50, coords: [50.4720, 30.6080] },
    { id: 'stop-49', district: 'dniprovskyi', title: 'Дарницька площа', fillLevel: 65, coords: [50.4330, 30.6230] },

    { id: 'stop-50', district: 'desnianskyi', title: 'Керченська площа', fillLevel: 50, coords: [50.4870, 30.6080] },
    { id: 'stop-51', district: 'desnianskyi', title: 'Троєщина (Закревського)', fillLevel: 75, coords: [50.5150, 30.6050] },
    { id: 'stop-52', district: 'desnianskyi', title: 'Просп. Червоної Калини', fillLevel: 30, coords: [50.5180, 30.6180] },
    { id: 'stop-53', district: 'desnianskyi', title: 'Вул. Теодора Драйзера', fillLevel: 85, coords: [50.5090, 30.6160] },
    { id: 'stop-54', district: 'desnianskyi', title: 'м. Електрички "Троєщина-2"', fillLevel: 20, coords: [50.4930, 30.5590] },
    { id: 'stop-55', district: 'desnianskyi', title: 'Лісовий масив', fillLevel: 40, coords: [50.4680, 30.6380] },
    { id: 'stop-56', district: 'desnianskyi', title: 'м. Лісова', fillLevel: 90, coords: [50.4630, 30.6540] },

    { id: 'stop-57', district: 'obolonskyi', title: 'м. Оболонь', fillLevel: 30, coords: [50.5010, 30.5010] },
    { id: 'stop-58', district: 'obolonskyi', title: 'м. Мінська', fillLevel: 82, coords: [50.5120, 30.5030] },
    { id: 'stop-59', district: 'obolonskyi', title: 'м. Героїв Дніпра', fillLevel: 95, coords: [50.5210, 30.5020] },
    { id: 'stop-60', district: 'obolonskyi', title: 'м. Почайна (Петрівка)', fillLevel: 65, coords: [50.4880, 30.5360] },
    { id: 'stop-61', district: 'obolonskyi', title: 'Площа Шевченка', fillLevel: 45, coords: [50.5250, 30.4580] },
    { id: 'stop-62', district: 'obolonskyi', title: 'Оболонська набережна', fillLevel: 15, coords: [50.5080, 30.5180] },
    { id: 'stop-63', district: 'obolonskyi', title: 'Вул. Полярна', fillLevel: 25, coords: [50.5200, 30.4760] },

    { id: 'stop-64', district: 'sviatoshynskyi', title: 'м. Святошин', fillLevel: 45, coords: [50.4570, 30.3950] },
    { id: 'stop-65', district: 'sviatoshynskyi', title: 'м. Житомирська', fillLevel: 75, coords: [50.4480, 30.3700] },
    { id: 'stop-66', district: 'sviatoshynskyi', title: 'м. Академмістечко', fillLevel: 90, coords: [50.4640, 30.3530] },
    { id: 'stop-67', district: 'sviatoshynskyi', title: 'Борщагівка (Симиренка)', fillLevel: 30, coords: [50.4130, 30.3800] },
    { id: 'stop-68', district: 'sviatoshynskyi', title: 'Кільцева дорога', fillLevel: 60, coords: [50.4090, 30.3620] },
    { id: 'stop-69', district: 'sviatoshynskyi', title: 'Вул. Чорнобильська', fillLevel: 15, coords: [50.4620, 30.3420] },
    { id: 'stop-70', district: 'sviatoshynskyi', title: 'Швидкісний трамвай (Кільцева)', fillLevel: 55, coords: [50.4220, 30.3820] }
];
const districtCenters = {
    'all': { coords: [50.4501, 30.5234], zoom: 11, name: "Увесь Київ (Усі райони)" },
    'solomianskyi': { coords: [50.4350, 30.4300], zoom: 14, name: "Солом'янський район" },
    'shevchenkivskyi': { coords: [50.4550, 30.5100], zoom: 14, name: "Шевченківський район" },
    'holosiivskyi': { coords: [50.3850, 30.5050], zoom: 13, name: "Голосіївський район" },    
    'pecherskyi': { coords: [50.4280, 30.5370], zoom: 14, name: "Печерський район" },      
    'podilskyi': { coords: [50.4710, 30.5130], zoom: 14, name: "Подільський район" },       
    'darnytskyi': { coords: [50.3950, 30.6400], zoom: 13, name: "Дарницький район" },     
    'dniprovskyi': { coords: [50.4570, 30.6030], zoom: 13, name: "Дніпровський район" },     
    'desnianskyi': { coords: [50.5130, 30.6120], zoom: 13, name: "Деснянський район" },
    'obolonskyi': { coords: [50.5120, 30.4950], zoom: 13, name: "Оболонський район" },      
    'sviatoshynskyi': { coords: [50.4480, 30.3630], zoom: 13, name: "Святошинський район" }
};

const markersMap = {};

let currentDistrict = 'all';

function filterDistrict(districtKey) {
    currentDistrict = districtKey;
    const target = districtCenters[districtKey];
    
    if (target) {
        map.setView(target.coords, target.zoom);
        document.getElementById('district-selected-text').innerText = target.name;
        document.getElementById('district-dropdown').classList.remove('active');
    }

    if (typeof currentRouteControl !== 'undefined' && currentRouteControl) {
        map.removeControl(currentRouteControl);
        currentRouteControl = null;
    }
    
    refreshMap();
}
        
function toggleDropdown(dropdownId) {
    document.getElementById(dropdownId).classList.toggle('active');
}

function getPriorityPoints() {
    return trashBinsData.filter(stop => {
        const matchesDistrict = (currentDistrict === 'all' || stop.district === currentDistrict);

        const isPriority = (stop.fillLevel === 'none' || stop.fillLevel > 50);
        
        return matchesDistrict && isPriority;
    });
}

function refreshMap() {
    const listContainer = document.getElementById('priority-list');
    if (listContainer) listContainer.innerHTML = '';
    
    let hasPriority = false;

    trashBinsData.forEach(bin => {
        let marker = markersMap[bin.id];

        if (!marker) {
            let color = '#2ecc71';
            if (bin.fillLevel === 'none') color = '#D3D3D3';
            else if (bin.fillLevel > 80) color = '#e74c3c';
            else if (bin.fillLevel > 50) color = '#e67e22';
            else if (bin.fillLevel > 40) color = '#f1c40f';

            marker = L.circleMarker(bin.coords, {
                radius: 8,
                fillColor: color,
                color: '#fff',
                weight: 2,
                opacity: 1,
                fillOpacity: 0.9
            });

            marker.bindPopup(`<b>${bin.title}</b><br>Заповненість: ${bin.fillLevel === 'none' ? '—' : bin.fillLevel + '%'}`);
            markersMap[bin.id] = marker;
        }

        // Перевіряємо, чи належить точка до обраного району
        const matchesDistrict = (currentDistrict === 'all' || bin.district === currentDistrict);

        if (matchesDistrict) {
            marker.addTo(map); // Показуємо маркер на карті
        } else {
            map.removeLayer(marker); // Ховаємо маркер іншого району
        }
    });

    // Отримуємо пріоритетні точки для поточного району та заповнюємо випадаючий список
    const priorityPoints = getPriorityPoints();

    if (priorityPoints.length > 0) {
        priorityPoints.forEach(bin => {
            let icon = '🔴';

            if (bin.fillLevel === 'none') {
                icon = '⚪'; 
            } else if (bin.fillLevel > 50 && bin.fillLevel <= 80) {
                icon = '🟠';
            }

            addListItem(bin.id, icon, bin.title);
        });
        hasPriority = true;
    }

    // Якщо в обраному районі немає пріоритетних точок
    if (!hasPriority && listContainer) {
        listContainer.innerHTML = '<div class="dropdown-item">✅ Заповненість усіх смітників в межах норми</div>';
    }
}

const districtBases = {
    'podilskyi': { title: 'База (Виноградар): просп. Європейського Союзу, 85', coords: [50.5040, 30.4140] },
    'obolonskyi': { title: 'База (Виноградар): просп. Європейського Союзу, 85', coords: [50.5040, 30.4140] },
    'shevchenkivskyi': { title: 'База: вул. Дегтярівська', coords: [50.4630, 30.4500] },
    'pecherskyi': { title: 'База: вул. Дегтярівська', coords: [50.4630, 30.4500] },
    'sviatoshynskyi': { title: 'База: вул. Миру, 21', coords: [50.4200, 30.3700] },
    'solomianskyi': { title: 'База (Чоколівка): вул. Волинська, 57', coords: [50.4300, 30.4600] },
    'holosiivskyi': { title: 'База (Чоколівка): вул. Волинська, 57', coords: [50.4300, 30.4600] },
    'dniprovskyi': { title: 'База (ДВРЗ): вул. Алма-Атинська, 8', coords: [50.4450, 30.6300] },
    'desnianskyi': { title: 'База (ДВРЗ): вул. Алма-Атинська, 8', coords: [50.4450, 30.6300] },
    'darnytskyi': { title: 'База (Рембаза): вул. Зрошувальна, 15', coords: [50.4100, 30.6700] }
};

function buildOptimizedRoute() {
    const priorityPoints = getPriorityPoints(); // Пріоритетні точки (>50% або 'none')

    if (priorityPoints.length === 0) {
        alert("У цьому районі немає пріоритетних точок для побудови маршруту!");
        return;
    }

    let waypoints = [];

    // Якщо вибрано конкретний район, додаємо його базу як першу точку маршруту
    if (currentDistrict !== 'all' && districtBases[currentDistrict]) {
        const base = districtBases[currentDistrict];
        waypoints.push(L.latLng(base.coords[0], base.coords[1]));
    }

    priorityPoints.forEach(point => {
        waypoints.push(L.latLng(point.coords[0], point.coords[1]));
    });

    if (typeof currentRouteControl !== 'undefined' && currentRouteControl) {
        map.removeControl(currentRouteControl);
    }

    currentRouteControl = L.Routing.control({
        waypoints: waypoints,
        routeWhileDragging: false,
        createMarker: function() { return null; },
        lineOptions: {
            styles: [
                { 
                    color: '#e74c3c', 
                    weight: 5, 
                    opacity: 0.8, 
                    dashArray: '10, 10' // Пунктирна лінія
                }
            ]
        }
    }).addTo(map);
}

function addListItem(id, icon, text) {
    const container = document.getElementById('priority-list');
    if (!container) return;
    const item = document.createElement('div');
    item.className = 'dropdown-item';
    item.innerHTML = `<span>${icon}</span> <span>${text}</span>`;
    
    item.onclick = () => {
        const marker = markersMap[id];
        if (marker) {
            map.setView(marker.getLatLng(), 16);
            marker.openPopup();
        }
    };
    
    container.appendChild(item);
}

function closePopup() {
    document.getElementById('info-popup').style.display = 'none';
}

function applyPermissions() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const reportBtn = document.getElementById('report-btn');

    if (isLoggedIn === 'true') {
        if (reportBtn) reportBtn.style.display = 'block'; // Показуємо кнопку
    } else {
        if (reportBtn) reportBtn.style.display = 'none';  // Ховаємо кнопку
    }
}

// Функція для відкриття/закриття форми
function toggleReportForm() {
    const form = document.getElementById('report-form-container');
    if (form.style.display === 'block') {
        form.style.display = 'none';
    } else {
        form.style.display = 'block';
    }
}

// Функція для "збереження" (поки що виводить дані в консоль або алерт)
function saveReport() {
    const period = document.getElementById('report-period').value;
    const station = document.getElementById('report-station').value;

    if (!station) {
        alert("Будь ласка, введіть назву зупинки!");
        return;
    }

    console.log(`Звіт створено: Період - ${period}, Зупинка - ${station}`);
    alert(`Звіт для зупинки "${station}" (${period}) успішно збережено!`);
    
    // Закриваємо форму після збереження
    document.getElementById('report-form-container').style.display = 'none';
}

// Закривати форму, якщо клікнули поза нею
window.onclick = function(event) {
    if (!event.target.matches('.report-btn')) {
        const dropdowns = document.getElementsByClassName("report-form-content");
        for (let i = 0; i < dropdowns.length; i++) {
            let openDropdown = dropdowns[i];
            if (openDropdown.style.display === 'block' && !openDropdown.contains(event.target)) {
                openDropdown.style.display = 'none';
            }
        }
    }
}

window.onload = function() {
    refreshMap();       // функція малювання точок
    applyPermissions();  // Перевірка прав доступу
};
