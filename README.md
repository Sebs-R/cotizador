# Cotizador de nuez pecan con cáscara

Aplicación web simple para calcular el **precio máximo a pagar por kg con cáscara** a productores, con base en:

- % de kernel vendible
- precio de venta del kernel
- costo de pelado por kg con cáscara
- margen objetivo de rentabilidad

## Fórmula

```text
Ingreso bruto = Kg con cáscara × (% kernel / 100) × Precio kernel
Costo pelado = Kg con cáscara × Costo pelado por kg
Margen objetivo = Ingreso bruto × (% margen / 100)

Precio máximo por kg con cáscara =
(Ingreso bruto - Costo pelado - Margen objetivo) / Kg con cáscara
```

## Uso local

Solo abre `index.html` en tu navegador.

También puedes usar un servidor local:

```bash
python3 -m http.server 8000
```

Luego entra a `http://localhost:8000`.
