(() => {
    // El gimnasio pertenece a la aventura, no a las prácticas aisladas.
    localizaciones.gimnasio = {
        nombre: 'OLD GYM VICE CITY', etiqueta: 'TU NEGOCIO · PATRIMONIO SQL',
        titulo: 'Tu propio gimnasio', descripcion: 'Has adquirido este negocio mediante una transacción SQL. La compra y el descuento del saldo se han confirmado juntos.',
        imagen: 'assets/propiedades/old_gym.png', avatar: null, mision: false
    };
    const disponible = destinoDisponible;
    destinoDisponible = destino => destino === 'gimnasio'
        ? Boolean(!Integration.modoPractica && partida?.retosCompletados.includes('victoria-5'))
        : disponible(destino);
    const punto = document.createElement('button');
    punto.className = 'punto-mapa gtd-gym'; punto.dataset.destino = 'gimnasio';
    punto.style.cssText = '--x:70.1%;--y:51%';
    punto.innerHTML = '<span class="nombre-punto">Old Gym Vice City</span>';
    punto.hidden = false;
    punto.addEventListener('click', () => abrirLocalizacion('gimnasio'));
    document.querySelector('.mapa-contenedor').append(punto);
    const mapaOriginal = actualizarMapa;
    actualizarMapa = function() { punto.hidden = Boolean(Integration.modoPractica); return mapaOriginal(); };

    // El catálogo no contiene distritos: se consultan aparte, sin alterar el reto.
    const catalogo = DanteGame.mostrarCatalogo;
    DanteGame.mostrarCatalogo = function(resultado) {
        catalogo.call(this, resultado);
        const panel = document.getElementById('dante-resultado-2');
        if (!panel) return;
        const mapa = document.createElement('section'); mapa.className = 'gtd-car-map';
        mapa.innerHTML = '<h3>LOCALIZADOR DE VEHÍCULOS</h3><p>Información complementaria de los concesionarios. El siguiente reto te enseñará a obtenerla mediante INNER JOIN.</p><div class="gtd-map-image"><img src="assets/mapa/01_mapa_vice_city.png" alt="Mapa esquemático de Vice City"></div><div class="gtd-dealer-list" aria-live="polite">Cargando localizaciones…</div>';
        panel.append(mapa);
        const modelos = new Set(resultado.values.map(f => f[0]));
        Database.ejecutarConsulta('dante', 'SELECT v.modelo,c.nombre,c.distrito FROM vehiculos v INNER JOIN concesionarios c ON v.id_concesionario=c.id_concesionario').then(res => {
            if (!mapa.isConnected) return;
            const lista = mapa.querySelector('.gtd-dealer-list'); lista.textContent = '';
            const grupos = new Map();
            for (const [modelo,nombre,distrito] of res.resultados?.[0]?.values || []) {
                if (!modelos.has(modelo)) continue;
                if (!grupos.has(distrito)) grupos.set(distrito, {nombre, coches:[]});
                grupos.get(distrito).coches.push(modelo);
            }
            const posiciones = {'Downtown':[36,34], 'Vice Beach':[76,37], 'Little Havana':[25,60]};
            for (const [distrito,grupo] of grupos) {
                const tarjeta = document.createElement('article');
                const titulo = document.createElement('strong'); titulo.textContent = `${distrito} · ${grupo.coches.length}`;
                tarjeta.append(titulo, document.createElement('p')); tarjeta.lastChild.textContent = grupo.nombre + ' — ' + grupo.coches.join(', ');
                lista.append(tarjeta);
                if (posiciones[distrito]) {
                    const pin = document.createElement('button'); pin.className = 'gtd-dealer-pin';
                    pin.style.left = posiciones[distrito][0]+'%'; pin.style.top = posiciones[distrito][1]+'%';
                    pin.textContent = '🚘 '+grupo.coches.length; pin.setAttribute('aria-label', distrito);
                    pin.onclick = () => { tarjeta.scrollIntoView({block:'nearest'}); tarjeta.focus(); };
                    tarjeta.tabIndex = -1; mapa.querySelector('.gtd-map-image').append(pin);
                }
            }
            if (!grupos.size) lista.textContent = 'No hay localizaciones disponibles.';
        }).catch(() => { mapa.querySelector('.gtd-dealer-list').textContent = 'No se pudieron cargar las localizaciones.'; });
    };

    // Mostrar el resultado antes de habilitar el avance, sin temporizadores.
    const completar = Missions.completarReto;
    Missions.completarReto = function() {
        completar.call(this);
        const boton = document.getElementById('mision-siguiente');
        if (!boton) return;
        const resultado = document.getElementById(`${this.misionActual.id}-resultado-${this.retoActual.id}`);
        if (!resultado || resultado.hidden) return;
        this.contenido.querySelector(".gtd-review")?.remove();
        const confirmar = document.createElement('button');
        confirmar.className = 'mision-boton gtd-review'; confirmar.textContent = '✓ HE REVISADO EL RESULTADO';
        boton.hidden = true; boton.before(confirmar);
        confirmar.onclick = () => { confirmar.remove(); boton.hidden = false; boton.focus(); };
        requestAnimationFrame(() => { if (resultado.isConnected) resultado.scrollIntoView({block:'start', behavior:'instant'}); });
    };
})();
