// 19.19 — Personajes y mapa adaptable.
(() => {
    const escena = document.getElementById('pantalla-localizacion');
    const retrato = document.createElement('img');
    retrato.className = 'gtd-personaje';
    retrato.alt = '';
    retrato.hidden = true;
    escena.prepend(retrato);
    const personajes = { lucia: 'LUCIA', dante: 'DANTE', victoria: 'VICTORIA' };
    const original = abrirLocalizacion;
    abrirLocalizacion = function(destino) {
        const resultado = original(destino);
        if (!escena.hidden && partida?.destinoActual === destino) {
            const nombre = personajes[destino];
            retrato.hidden = !nombre;
            escena.classList.toggle('con-personaje', Boolean(nombre));
            if (nombre) retrato.src = `assets/personajes/${nombre}_SIN_FONDO.webp`;
        }
        return resultado;
    };
    // La apertura automática de una práctica puede preceder a este módulo.
    if (!escena.hidden && partida?.destinoActual && personajes[partida.destinoActual]) {
        retrato.src = `assets/personajes/${personajes[partida.destinoActual]}_SIN_FONDO.webp`;
        retrato.hidden = false;
        escena.classList.add('con-personaje');
    }
    const mapa = document.getElementById('pantalla-mapa');
    const hud = document.getElementById('hud');
    function ajustar() {
        const alto = hud.getBoundingClientRect().height;
        if (alto) document.documentElement.style.setProperty('--gtd-hud-height', `${alto}px`);
        if (mapa.hidden) return;
        const cabecera = mapa.querySelector('.mapa-cabecera').getBoundingClientRect().height;
        const pie = Math.max(mapa.querySelector('.leyenda-estados').getBoundingClientRect().height, document.getElementById('btn-regresar-apartamento').getBoundingClientRect().height);
        mapa.style.setProperty('--gtd-map-height', `${Math.max(120, window.innerHeight - alto - cabecera - pie - 48)}px`);
    }
    new ResizeObserver(ajustar).observe(hud);
    new MutationObserver(ajustar).observe(mapa, {attributes:true, attributeFilter:['hidden']});
    window.addEventListener('resize', ajustar);
    ajustar();
})();
