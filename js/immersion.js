(() => {
    function animate(el, cls) {
        if (!el) return;
        el.classList.remove(cls);
        void el.offsetWidth;
        el.classList.add(cls);
    }
    const screen = mostrarPantalla;
    mostrarPantalla = function(...args) {
        const result = screen.apply(this,args);
        const el = Object.values(pantallas).find(p => !p.hidden);
        if (el && el !== pantallas.inicio) animate(el,'gtd-scene-enter');
        return result;
    };
    let lastMoney = partida?.dinero, lastXP = partida?.xp;
    const hudUpdate = actualizarHUD;
    actualizarHUD = function(...args) {
        const result = hudUpdate.apply(this,args);
        if (partida) {
            if (lastMoney !== undefined && lastMoney !== partida.dinero) animate(document.getElementById('hud-dinero'),'gtd-reward-pulse');
            if (lastXP !== undefined && lastXP !== partida.xp) animate(document.getElementById('hud-xp'),'gtd-reward-pulse');
            lastMoney = partida.dinero; lastXP = partida.xp;
        }
        return result;
    };
    for (const method of ['mostrarIntroduccion','mostrarFinal']) {
        const original = Missions[method];
        Missions[method] = function(...args) {
            const result = original.apply(this,args);
            animate(this.contenido,'gtd-mission-enter');
            return result;
        };
    }
    const mapUpdate = actualizarMapa;
    let previous = new Map();
    actualizarMapa = function(...args) {
        const result = mapUpdate.apply(this,args);
        document.querySelectorAll('.punto-mapa').forEach(pin => {
            const available = !pin.classList.contains('bloqueado');
            if (available && previous.get(pin.dataset.destino) === false) animate(pin,'gtd-unlocked');
            previous.set(pin.dataset.destino,available);
        });
        return result;
    };
})();
