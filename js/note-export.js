/**
 * Exportador de notita navideña como imagen PNG de alta calidad (1080 x 1350 px).
 * Dibuja una tarjeta editorial navideña directamente en Canvas HTML5
 * y ofrece descarga directa o modal compatible en dispositivos móviles.
 */

export async function exportNoteAsPng(messageText) {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Continuar con fuentes disponibles
    }
  }

  const width = 1080;
  const height = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D no disponible');

  // 1. Fondo crema elegante con sutil viñeta cálida
  const bgGrad = ctx.createRadialGradient(
    width / 2,
    height * 0.42,
    120,
    width / 2,
    height / 2,
    height * 0.78
  );
  bgGrad.addColorStop(0, '#FFFDF8');
  bgGrad.addColorStop(0.65, '#F7F2E9');
  bgGrad.addColorStop(1, '#EDE2CF');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Marco doble dorado delicado
  ctx.strokeStyle = '#B89A62';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.strokeStyle = 'rgba(184, 154, 98, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, width - 152, height - 152);

  // 3. Ramas navideñas en las cuatro esquinas
  drawCornerPine(ctx, 76, 76, 1, 1);
  drawCornerPine(ctx, width - 76, 76, -1, 1);
  drawCornerPine(ctx, 76, height - 76, 1, -1);
  drawCornerPine(ctx, width - 76, height - 76, -1, -1);

  // 4. Pequeñas estrellas doradas decorativas
  drawStar(ctx, width / 2, 168, 16, 6, '#B89A62');
  drawStar(ctx, 260, 230, 8, 3, 'rgba(184, 154, 98, 0.55)');
  drawStar(ctx, width - 260, 230, 8, 3, 'rgba(184, 154, 98, 0.55)');
  drawStar(ctx, 240, height - 240, 7, 2.5, 'rgba(184, 154, 98, 0.5)');
  drawStar(ctx, width - 240, height - 240, 7, 2.5, 'rgba(184, 154, 98, 0.5)');

  // 5. Encabezado: «Un detalle para ti»
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#B89A62';
  ctx.font = '600 24px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('UN DETALLE PARA TI', width / 2, 248);

  // Línea divisoria superior
  ctx.strokeStyle = 'rgba(184, 154, 98, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 70, 290);
  ctx.lineTo(width / 2 + 70, 290);
  ctx.stroke();

  // 6. Mensaje seleccionado con ajuste automático de línea
  const quotedMessage = `«${messageText}»`;
  const maxTextWidth = width - 230;
  let fontSize = 54;
  if (quotedMessage.length > 110) fontSize = 48;
  if (quotedMessage.length > 145) fontSize = 44;

  ctx.fillStyle = '#263E33';
  ctx.font = `italic 500 ${fontSize}px "Cormorant Garamond", Georgia, serif`;

  const lines = wrapText(ctx, quotedMessage, maxTextWidth);
  const lineHeight = fontSize * 1.38;
  const blockHeight = lines.length * lineHeight;
  const centerY = 650;
  let startY = centerY - blockHeight / 2 + lineHeight / 2;

  lines.forEach((line) => {
    ctx.fillText(line, width / 2, startY);
    startY += lineHeight;
  });

  // 7. Sello/estrella inferior y firma institucional
  ctx.strokeStyle = 'rgba(184, 154, 98, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 90, 985);
  ctx.lineTo(width / 2 + 90, 985);
  ctx.stroke();

  ctx.fillStyle = '#873D42';
  ctx.font = '400 48px "Sacramento", Georgia, cursive';
  ctx.fillText('Con cariño, el equipo de Calidad y SST', width / 2, 1068);

  ctx.fillStyle = '#665647';
  ctx.font = '600 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillText('NAVIDAD 2026  ·  18 DE DICIEMBRE', width / 2, 1148);

  // 8. Exportar a Blob/DataURL y entregar al usuario
  const dataUrl = canvas.toDataURL('image/png');
  const fileName = 'mi-notita-navidad-ajover-darnel-2026.png';

  const isTouchMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

  if (!isTouchMobile) {
    triggerDownload(dataUrl, fileName);
    return;
  }

  // En móviles mostramos vista previa amigable + opción compartir + descarga
  triggerDownload(dataUrl, fileName);
  openExportModal(canvas, dataUrl, fileName);
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

function drawCornerPine(ctx, originX, originY, dirX, dirY) {
  ctx.save();
  ctx.translate(originX, originY);
  ctx.scale(dirX, dirY);

  // Tallo principal
  ctx.strokeStyle = '#49634E';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(8, 12);
  ctx.quadraticCurveTo(68, 38, 132, 112);
  ctx.stroke();

  // Agujas de pino
  const needles = [
    [28, 22, 14, 62],
    [48, 32, 32, 78],
    [70, 48, 52, 96],
    [94, 68, 74, 114],
    [42, 26, 80, 14],
    [66, 44, 108, 28],
    [90, 64, 132, 48]
  ];

  ctx.lineWidth = 2.2;
  needles.forEach(([x1, y1, x2, y2], idx) => {
    ctx.strokeStyle = idx > 3 ? '#5A7760' : '#49634E';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  });

  // Frutos rojo vino y detalle dorado
  const berries = [
    [52, 42, 7.5, '#873D42'],
    [64, 52, 6, '#9B4A50'],
    [42, 54, 5.5, '#873D42'],
    [104, 84, 5, '#D8C19A']
  ];
  berries.forEach(([bx, by, br, color]) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

function drawStar(ctx, cx, cy, outerR, innerR, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i += 1) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (Math.PI / 4) * i - Math.PI / 2;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function triggerDownload(dataUrl, fileName) {
  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function openExportModal(canvas, dataUrl, fileName) {
  const modal = document.getElementById('export-modal');
  const preview = document.getElementById('export-modal-preview');
  const downloadLink = document.getElementById('export-modal-download');
  const shareBtn = document.getElementById('export-modal-share');
  const closeBtn = document.getElementById('export-modal-close');
  const backdrop = document.getElementById('export-modal-backdrop');

  if (!modal || !preview || !downloadLink) return;

  preview.src = dataUrl;
  downloadLink.href = dataUrl;
  downloadLink.download = fileName;
  modal.hidden = false;

  const closeModal = () => {
    modal.hidden = true;
  };

  if (closeBtn) closeBtn.onclick = closeModal;
  if (backdrop) backdrop.onclick = closeModal;

  if (shareBtn && navigator.canShare && typeof canvas.toBlob === 'function') {
    canvas.toBlob((blob) => {
      if (!blob) return;
      const file = new File([blob], fileName, { type: 'image/png' });
      if (navigator.canShare({ files: [file] })) {
        shareBtn.hidden = false;
        shareBtn.onclick = async () => {
          try {
            await navigator.share({
              files: [file],
              title: 'Mi notita de Navidad — Equipo de Calidad y SST 2026',
              text: 'Un año de recuerdos, una Navidad de esperanza.'
            });
          } catch {
            // El usuario canceló el menú compartir
          }
        };
      }
    }, 'image/png');
  }
}
