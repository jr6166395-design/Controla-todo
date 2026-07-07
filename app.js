// 1. SELECTORES DE ELEMENTOS DEL HTML
const form = document.getElementById('form-transaccion');
const listaTransacciones = document.getElementById('lista-transacciones');
const listaVacia = document.getElementById('lista-vacia');
const btnLimpiar = document.getElementById('btn-limpiar');

// Selectores del Dashboard
const txtIngresos = document.getElementById('total-ingresos');
const txtGastos = document.getElementById('total-gastos');
const txtBalance = document.getElementById('balance-neto');

// 2. CARGAR DATOS (LOCALSTORAGE)
let transacciones = JSON.parse(localStorage.getItem('SaaS_transacciones')) || [];

// 3. FUNCIÓN PARA CALCULAR TOTALES
function actualizarDashboard() {
    let ingresos = 0;
    let gastos = 0;

    transacciones.forEach(t => {
        if (t.tipo === 'ingreso') {
            ingresos += t.monto;
        } else {
            gastos += t.monto;
        }
    });

    const balance = ingresos - gastos;
    txtIngresos.innerText = `$${ingresos.toFixed(2)}`;
    txtGastos.innerText = `$${gastos.toFixed(2)}`;
    txtBalance.innerText = `$${balance.toFixed(2)}`;
    txtBalance.className = balance < 0 ? "text-lg font-bold text-rose-400" : "text-lg font-bold text-emerald-400";
}

// 4. FUNCIÓN PARA MOSTRAR LISTA
function renderizarLista() {
    listaTransacciones.innerHTML = '';
    if (transacciones.length === 0) {
        listaTransacciones.appendChild(listaVacia);
        return;
    }
    transacciones.slice().reverse().forEach(t => {
        const item = document.createElement('div');
        item.className = "flex justify-between items-center p-3 text-sm border-b border-slate-700/50";
        item.innerHTML = `
            <div><p class="font-medium text-slate-200">${t.categoria}</p><p class="text-xs text-slate-400">${t.descripcion}</p></div>
            <div class="text-right"><p class="font-bold ${t.tipo === 'ingreso' ? 'text-emerald-400' : 'text-rose-400'}">${t.tipo === 'ingreso' ? '+' : '-'}$${t.monto.toFixed(2)}</p></div>
        `;
        listaTransacciones.appendChild(item);
    });
}

// 5. EVENTO: AÑADIR
form.addEventListener('submit', function(e) {
    e.preventDefault();
    const nuevaTransaccion = {
        monto: parseFloat(document.getElementById('monto').value),
        tipo: document.getElementById('tipo').value,
        categoria: document.getElementById('categoria').value,
        descripcion: document.getElementById('descripcion').value,
        fecha: new Date().toLocaleDateString()
    };
    transacciones.push(nuevaTransaccion);
    localStorage.setItem('SaaS_transacciones', JSON.stringify(transacciones));
    form.reset();
    init();
});

// 6. EVENTO: LIMPIAR
btnLimpiar.addEventListener('click', () => {
    transacciones = [];
    localStorage.removeItem('SaaS_transacciones');
    init();
});

function init() { actualizarDashboard(); renderizarLista(); }
init();
