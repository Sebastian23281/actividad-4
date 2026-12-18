function crearCaratulaFallback(img) {
    const title = img.dataset.coverTitle || 'GAME';
    const tag = img.dataset.coverTag || 'GAMESTORE';
    const accent = img.dataset.coverAccent || '#00f0ff';

    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600" viewBox="0 0 1200 600">
            <defs>
                <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#0d0c1d"/>
                    <stop offset="55%" stop-color="#1d1740"/>
                    <stop offset="100%" stop-color="${accent}" stop-opacity="0.45"/>
                </linearGradient>
            </defs>
            <rect width="1200" height="600" fill="url(#bg)"/>
            <rect x="36" y="36" width="1128" height="528" rx="24" fill="none" stroke="${accent}" stroke-width="4" stroke-opacity="0.7"/>
            <text x="80" y="130" fill="${accent}" font-family="Segoe UI, Arial, sans-serif" font-size="34" font-weight="700" letter-spacing="4">${tag}</text>
            <text x="80" y="320" fill="#ffffff" font-family="Segoe UI, Arial, sans-serif" font-size="68" font-weight="800">${title}</text>
            <text x="80" y="510" fill="#b8b8d1" font-family="Segoe UI, Arial, sans-serif" font-size="28">GameStore • Carátula local de respaldo</text>
        </svg>
    `.trim();

    img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

document.addEventListener('DOMContentLoaded', () => {
    // Respaldo para portadas/banners si falta algún archivo en img/
    document.querySelectorAll('img.game-cover').forEach(img => {
        img.addEventListener('error', () => crearCaratulaFallback(img), { once: true });
        if (img.complete && img.naturalWidth === 0) {
            crearCaratulaFallback(img);
        }
    });

    // Solo habilita el hover del GIF si el archivo existe y carga bien
    document.querySelectorAll('img.img-gif').forEach(gifImg => {
        const ocultarBadge = () => {
            const badge = gifImg.parentElement?.querySelector('.gif-badge');
            if (badge) badge.remove();
        };

        gifImg.addEventListener('load', () => {
            if (gifImg.naturalWidth > 0) {
                gifImg.classList.add('gif-ready');
            }
        });

        gifImg.addEventListener('error', () => {
            gifImg.remove();
            ocultarBadge();
        }, { once: true });

        if (gifImg.complete) {
            if (gifImg.naturalWidth > 0) {
                gifImg.classList.add('gif-ready');
            } else {
                gifImg.remove();
                ocultarBadge();
            }
        }
    });

    // Lógica del carrito
    let cantidadTotal = 0;
    let totalAcumulado = 0;

    const botonesComprar = document.querySelectorAll('.btn-buy');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');

    botonesComprar.forEach(boton => {
        boton.addEventListener('click', () => {
            const nombre = boton.getAttribute('data-nombre');
            const precio = parseFloat(boton.getAttribute('data-precio'));

            cantidadTotal++;
            totalAcumulado += precio;

            cartCountEl.textContent = cantidadTotal;
            cartTotalEl.textContent = totalAcumulado.toFixed(2);

            alert(
                `¡Juego agregado al carrito!\n\n` +
                `Juego: ${nombre}\n` +
                `Precio: $${precio.toFixed(2)}\n` +
                `Cantidad acumulada: ${cantidadTotal}\n` +
                `Total acumulado: $${totalAcumulado.toFixed(2)}`
            );

            const textoOriginal = boton.innerHTML;
            boton.classList.add('btn-added');
            boton.innerHTML = '<i class="bi bi-check-lg me-1"></i>Agregado';
            boton.disabled = true;

            setTimeout(() => {
                boton.classList.remove('btn-added');
                boton.innerHTML = textoOriginal;
                boton.disabled = false;
            }, 1500);
        });
    });
});
