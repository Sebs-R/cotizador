const form = document.getElementById('form-cotizador');
const resultado = document.getElementById('resultado');

const formatNumber = new Intl.NumberFormat('es-MX', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  minimumFractionDigits: 2,
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const kilosCascara = Number(document.getElementById('kilosCascara').value);
  const porcentajeKernel = Number(document.getElementById('porcentajeKernel').value);
  const precioKernel = Number(document.getElementById('precioKernel').value);
  const costoPelado = Number(document.getElementById('costoPelado').value);
  const margen = Number(document.getElementById('margen').value);

  if (kilosCascara <= 0) {
    alert('Los kilos con cáscara deben ser mayores a 0.');
    return;
  }

  const kernelEstimado = kilosCascara * (porcentajeKernel / 100);
  const ingresoBruto = kernelEstimado * precioKernel;
  const costoTotalPelado = kilosCascara * costoPelado;
  const margenObjetivo = ingresoBruto * (margen / 100);
  const montoProductor = ingresoBruto - costoTotalPelado - margenObjetivo;
  const precioKgCascara = montoProductor / kilosCascara;

  document.getElementById('kernelEstimado').textContent = formatNumber.format(kernelEstimado);
  document.getElementById('ingresoBruto').textContent = formatCurrency.format(ingresoBruto);
  document.getElementById('costoTotalPelado').textContent = formatCurrency.format(costoTotalPelado);
  document.getElementById('margenObjetivo').textContent = formatCurrency.format(margenObjetivo);
  document.getElementById('montoProductor').textContent = formatCurrency.format(montoProductor);
  document.getElementById('precioKgCascara').textContent = formatCurrency.format(precioKgCascara);

  resultado.hidden = false;
});
