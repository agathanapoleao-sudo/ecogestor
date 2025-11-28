// Função para centralizar o mapa no ponto escolhido
function goToLocation(lat, lng) {
  if (typeof map !== "undefined") {
    map.setView([lat, lng], 16); // zoom 16 para aproximar
    L.marker([lat, lng]).addTo(map);
  } else {
    alert("Mapa não carregado.");
  }
}

const pointsListContainer = document.getElementById('pointsList');
const mapElement = document.getElementById('map');
const modalBackdrop = document.getElementById('modalBackdrop');
const closeModalBtn = document.getElementById('closeModal');
const cancelBtn = document.getElementById('cancelBtn');
const inputPoint = document.getElementById('inputPoint');

// Variável global para armazenar a instância do mapa Leaflet (presume que já está inicializado no seu <div id="map">)
let map; 

// --- 1. Inicialização do Mapa (Necessário para a funcionalidade "Ir") ---
// Como você incluiu o Leaflet, precisamos inicializar o mapa.
// Vou usar uma localização central para São José dos Campos.

function initMap() {
    if (mapElement) {
        // Inicializa o mapa com a vista central da região
        map = L.map('map').setView([-23.1895, -45.8850], 13);

        // Adiciona a camada de mapa (Tile Layer)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);

        // Adiciona marcadores (opcional, mas bom para visualização)
        pontosDeColeta.forEach(point => {
            L.marker([point.lat, point.lon]).addTo(map)
                .bindPopup(`<b>${point.nome}</b><br>${point.materiais}`);
        });
    }
}

// --- 2. Geração da Lista de Pontos de Coleta ---
function renderPointsList() {
    if (!pointsListContainer) return;

    pointsListContainer.innerHTML = ''; // Limpa a lista antes de renderizar

    pontosDeColeta.forEach(point => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('point-item');
        itemDiv.setAttribute('data-point-id', point.id); // Adiciona ID para manipulação

        itemDiv.innerHTML = `
            <h4>${point.nome}</h4>
            <p>${point.materiais}</p>
            <div class="point-actions">
                <button class="btn btn-ir" data-lat="${point.lat}" data-lon="${point.lon}">Ir</button>
                <button class="btn btn-agendar" data-point-name="${point.nome}">Agendar</button>
            </div>
        `;
        pointsListContainer.appendChild(itemDiv);
    });
    
    // Adiciona o evento de clique aos botões gerados
    attachListEventListeners();
}

// --- 3. Funções de Manipulação de Eventos ---

function attachListEventListeners() {
    // Eventos para o botão "Ir"
    document.querySelectorAll('.btn-ir').forEach(button => {
        button.addEventListener('click', (e) => {
            const lat = parseFloat(e.target.getAttribute('data-lat'));
            const lon = parseFloat(e.target.getAttribute('data-lon'));
            
            if (map && !isNaN(lat) && !isNaN(lon)) {
                // Centraliza o mapa no ponto clicado e define um bom nível de zoom (16)
                map.flyTo([lat, lon], 16); 
                console.log(`Mapa centralizado em: ${lat}, ${lon}`);
            }
        });
    });

    // Eventos para o botão "Agendar"
    document.querySelectorAll('.btn-agendar').forEach(button => {
        button.addEventListener('click', (e) => {
            const pointName = e.target.getAttribute('data-point-name');
            inputPoint.value = pointName; // Preenche o nome do ponto no modal
            modalBackdrop.style.display = 'flex'; // Exibe o modal
        });
    });
}

// --- 4. Eventos do Modal ---

function attachModalEvents() {
    closeModalBtn.addEventListener('click', () => {
        modalBackdrop.style.display = 'none';
    });

    cancelBtn.addEventListener('click', () => {
        modalBackdrop.style.display = 'none';
    });

    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) {
            modalBackdrop.style.display = 'none';
        }
    });

    document.getElementById('pickupForm').addEventListener('submit', (e) => {
        e.preventDefault();
        // Lógica de agendamento aqui...
        alert('Agendamento confirmado!');
        modalBackdrop.style.display = 'none';
    });
}


// --- 5. Inicialização (Execução) ---
document.addEventListener('DOMContentLoaded', () => {
    initMap(); // Inicializa o mapa
    renderPointsList(); // Gera a lista de pontos
    attachModalEvents(); // Atribui eventos ao modal
});

// Gamificação
function computeBadges(points){
  const badges=[];
  if(points>=50) badges.push('Eco Hero — 50pts');
  if(points>=150) badges.push('Reciclador Pro — 150pts');
  if(points>=300) badges.push('Mestre Circular — 300pts');
  return badges;
}
function rankName(points){
  if(points>=300) return 'Mestre';
  if(points>=150) return 'Pro';
  if(points>=50) return 'Ativo';
  return 'Novato';
}
function renderUser(){
  document.getElementById('userPoints').textContent=user.points;
  document.getElementById('rankLabel').textContent=rankName(user.points);
  const progress=(user.points>300?100:(user.points/300*100))+'%';
  document.getElementById('progress').style.width=progress;
  const badgesEl=document.getElementById('badges'); badgesEl.innerHTML='';
  user.badges.forEach(b=>{ const d=document.createElement('div'); d.className='badge'; d.textContent=b; badgesEl.appendChild(d); });
}


// Init
loadLocal(); renderPoints(); renderScheduled(); renderUser();
// Buscar endereço usando Nominatim
document.getElementById('goAddress').onclick = async () => {
  const query = document.getElementById('addressInput').value;
  if(!query) return alert('Digite um endereço');
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`;
  try{
    const resp = await fetch(url);
    const data = await resp.json();
    if(data.length===0) return alert('Endereço não encontrado');
    const loc = data[0];
    map.setView([loc.lat, loc.lon],16);
    L.marker([loc.lat, loc.lon]).addTo(map).bindPopup("📍 Sua localização").openPopup();
  }catch(err){
    console.error(err);
    alert('Erro ao buscar endereço');
  }
}

// Usar geolocalização do navegador
document.getElementById('useCurrent').onclick = () => {
  if(!navigator.geolocation) return alert('Geolocalização não suportada no seu navegador');
  navigator.geolocation.getCurrentPosition(pos=>{
    const {latitude, longitude} = pos.coords;
    map.setView([latitude, longitude],16);
    L.marker([latitude, longitude]).addTo(map).bindPopup("📍 Sua localização atual").openPopup();
  }, err=>{
    alert('Não foi possível obter sua localização');
  });
}



document.getElementById('identifyBtn').onclick = () => {
  const value = document.getElementById('residueInput').value.toLowerCase();
  const result = document.getElementById('identifyResult');

  if(!value) return alert('Digite algum resíduo!');
  if(value.includes('plástico') || value.includes('pet')) result.textContent = '♻ Este item é reciclável como Plástico';
  else if(value.includes('papel') || value.includes('papéis')) result.textContent = '♻ Este item é reciclável como Papel';
  else if(value.includes('vidro')) result.textContent = '♻ Este item é reciclável como Vidro';
  else if(value.includes('metal') || value.includes('lata')) result.textContent = '♻ Este item é reciclável como Metal';
  else result.textContent = '❌ Não identificado como reciclável. Pode ser rejeito.';
}
document.getElementById('identifyBtn').onclick = () => {
  const value = document.getElementById('residueInput').value.toLowerCase();
  const result = document.getElementById('identifyResult');

  // Simulação simples
  if(!value) return alert('Digite algum resíduo!');
  if(value.includes('plástico') || value.includes('pet')) result.textContent = '♻ Este item é reciclável como Plástico';
  else if(value.includes('papel') || value.includes('papéis')) result.textContent = '♻ Este item é reciclável como Papel';
  else if(value.includes('vidro')) result.textContent = '♻ Este item é reciclável como Vidro';
  else if(value.includes('metal') || value.includes('lata')) result.textContent = '♻ Este item é reciclável como Metal';
  else result.textContent = '❌ Não identificado como reciclável. Pode ser rejeito.';
}
