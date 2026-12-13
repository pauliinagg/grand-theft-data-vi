// 19.19.B — Mensajería narrativa, independiente de los retos SQL.
(() => {
    const contactos = {
        lucia: { nombre: 'Lucía', avatar: 'LUCIA', empresa: "Lucia's Customs" },
        dante: { nombre: 'Dante', avatar: 'DANTE', empresa: 'Dante Motors' },
        victoria: { nombre: 'Victoria', avatar: 'VICTORIA', empresa: 'Victoria Enterprises' }
    };
    const mensajes = [
        { id:'l1', contacto:'lucia', texto:'¡Bienvenido a Vice City! Tengo un problema con los datos del taller. Necesito organizar clientes, vehículos y reparaciones. ¿Te pasas por aquí?' },
        { id:'l2', contacto:'lucia', fin:'lucia', texto:'¡Increíble trabajo! Ya tenemos una base de datos en condiciones. Le he hablado de ti a Dante.' },
        { id:'d1', contacto:'dante', previo:'lucia', texto:'Lucía me ha recomendado tus servicios. Necesito consultar los datos de mis concesionarios y descubrir qué negocio funciona mejor. Ven a Dante Motors.' },
        { id:'d2', contacto:'dante', fin:'dante', texto:'Excelente análisis. Victoria está buscando a alguien que sepa gestionar datos con precisión. Te va a escribir.' },
        { id:'v1', contacto:'victoria', previo:'dante', texto:'Dante me ha contado lo que sabes hacer. Tengo una propuesta: gestionar vehículos, propiedades y negocios sin poner en riesgo nuestros datos. Te espero en mi oficina.' },
        { id:'v2', contacto:'victoria', fin:'victoria', texto:'Lo has conseguido. Has construido tu imperio y demostrado que sabes proteger sus datos. ¡Enhorabuena!' }
    ];
    let chat = null;
    const icono = document.querySelector('[data-app="mensajes"] .app-icono');
    const hudBoton = document.getElementById('btn-telefono');
    const badge = document.createElement('span'); badge.className='gtd-msg-badge'; badge.hidden=true; icono.append(badge);
    const hudBadge = document.createElement('span'); hudBadge.className='gtd-msg-badge'; hudBadge.hidden=true; hudBoton.append(hudBadge);
    const aviso = document.createElement('dialog'); aviso.className='gtd-msg-priority'; aviso.setAttribute('aria-label','Mensaje prioritario'); document.body.append(aviso);
    let actual=null;
    aviso.addEventListener('cancel',e=>e.preventDefault());
    function mostrarPrioritario() {
        if (!partida || hud.hidden || Integration.modoPractica || aviso.open || document.querySelector('dialog[open]')) return;
        const e=estado();
        const m=disponibles().find(m=>!e.leidos.includes(m.id)&&!e.avisados.includes(m.id));
        if(!m) return;
        actual=m; const c=contactos[m.contacto];
        aviso.innerHTML=`<div class="gtd-priority-label">● MENSAJE NUEVO</div><img src="${avatar(c)}" alt=""><h2>${c.nombre}</h2><p>${c.empresa}</p><blockquote>${m.texto}</blockquote><button type="button" class="boton principal">LEER MENSAJE →</button>`;
        aviso.querySelector('button').onclick=()=>{
            const id=actual.contacto; aviso.close(); Phone.abrir(); Phone.abrirApp('mensajes'); abrirChat(id);
        };
        aviso.showModal();
    }
    // Reintentar al cerrar cualquier diálogo, sin interrumpir retos ni terminal.
    document.addEventListener('close',()=>setTimeout(mostrarPrioritario,0),true);
    function disponibles() {
        if (!partida || partida.ubicacion === 'aeropuerto') return [];
        return mensajes.filter(m => {
            if (Integration.modoPractica && m.contacto !== Integration.misionDirecta) return false;
            if (m.fin) return partida.misionesCompletadas.includes(m.fin);
            if (m.previo) return Integration.modoPractica || partida.misionesCompletadas.includes(m.previo);
            return true;
        });
    }
    function estado() {
        const anterior = partida.mensajeria;
        const ids = mensajes.map(m=>m.id);
        const limpiar = a => Array.isArray(a) ? [...new Set(a.filter(x=>ids.includes(x)))] : [];
        const e = { leidos:limpiar(anterior?.leidos), avisados:limpiar(anterior?.avisados) };
        if (partida.mensajeLuciaLeido && !e.leidos.includes('l1')) e.leidos.push('l1');
        partida.mensajeria=e; return e;
    }
    function sincronizar(notificar=true) {
        if (!partida || hud.hidden) { if(aviso.open) aviso.close(); badge.hidden=true; hudBadge.hidden=true; return; }
        const lista=disponibles(), e=estado();
        const pendientes=lista.filter(m=>!e.leidos.includes(m.id));
        const nuevos=pendientes.filter(m=>!e.avisados.includes(m.id));
        for (const b of [badge,hudBadge]) { b.textContent=pendientes.length; b.hidden=!pendientes.length; }
        if (notificar && nuevos.length) queueMicrotask(mostrarPrioritario);
        Progress.guardar(partida);
    }
    function avatar(c) { return `assets/avatares/FOTO_PERFIL_${c.avatar}.webp`; }
    Phone.mostrarMensajes = function() {
        chat=null; this.titulo.textContent='Mensajes'; sincronizar(false);
        const lista=disponibles(), e=estado();
        this.contenido.innerHTML=Object.entries(contactos).map(([id,c])=>{
            const ms=lista.filter(m=>m.contacto===id), n=ms.filter(m=>!e.leidos.includes(m.id)).length;
            return `<button type="button" class="gtd-chat-contact" data-chat="${id}" ${ms.length?'':'disabled'}><img src="${avatar(c)}" alt=""><span><strong>${c.nombre}</strong><small>${ms.length?ms.at(-1).texto:'Contacto bloqueado'}</small></span>${n?`<b>${n}</b>`:''}</button>`;
        }).join('');
        this.contenido.querySelectorAll('[data-chat]').forEach(b=>b.onclick=()=>abrirChat(b.dataset.chat));
    };
    function abrirChat(id) {
        const lista=disponibles().filter(m=>m.contacto===id); if (!lista.length) return;
        chat=id; const c=contactos[id], e=estado();
        e.leidos=[...new Set([...e.leidos,...lista.map(m=>m.id)])]; e.avisados=[...new Set([...e.avisados,...lista.map(m=>m.id)])]; Progress.guardar(partida); sincronizar(false);
        Phone.titulo.textContent=c.nombre;
        Phone.contenido.innerHTML=`<div class="gtd-chat-header"><img src="${avatar(c)}" alt=""><div><strong>${c.nombre}</strong><small>${c.empresa}</small></div></div><div class="gtd-chat-history">${lista.map(m=>`<div class="gtd-chat-bubble">${m.texto}</div>`).join('')}</div><button class="phone-accion" id="gtd-chat-visit">${id==='lucia'&&!partida.mensajeLuciaLeido?'ACEPTAR ENCARGO':'VISITAR LOCALIZACIÓN'} →</button>`;
        document.getElementById('gtd-chat-visit').onclick=()=>{
            Phone.cerrar();
            if (Integration.modoPractica) { partida.introPracticaAceptada=true; Progress.guardar(partida); abrirLocalizacion(id); }
            else if (id==='lucia'&&!partida.mensajeLuciaLeido) { partida.mensajeLuciaLeido=true; Progress.guardar(partida); mostrarPantalla('mapa'); }
            else abrirLocalizacion(id);
        };
    }
    const inicio=Phone.mostrarInicio;
    Phone.mostrarInicio=function(...args){chat=null; const r=inicio.apply(this,args); sincronizar(false); return r;};
    document.getElementById('telefono-atras').addEventListener('click',e=>{
        if(Phone.aplicacionActual==='mensajes'&&chat){e.stopImmediatePropagation(); Phone.mostrarMensajes();}
    },true);
    const actualizar=actualizarHUD;
    actualizarHUD=function(...args){const r=actualizar.apply(this,args); sincronizar(); return r;};
    const pantalla=mostrarPantalla;
    mostrarPantalla=function(...args){const r=pantalla.apply(this,args); sincronizar(); return r;};
    // Conservamos el diálogo original de Lucía y su aceptación.
    document.getElementById('btn-aceptar-mision').addEventListener('click',()=>sincronizar(false));
    sincronizar();
})();
