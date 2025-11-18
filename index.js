const API_URL = 'http://localhost:3000/api';

// Navegação entre seções
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.dataset.section;

        // Atualizar botões
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Atualizar seções
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(section).classList.add('active');
    });
});

// Máscara de CPF
document.getElementById('cliente-cpf').addEventListener('input', function (e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 11) {
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d)/, '$1.$2');
        value = value.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    }
    e.target.value = value;
});

// Funções de mensagem
function showMessage(section, message, type = 'success') {
    const messageDiv = document.getElementById(`message-${section}`);
    messageDiv.innerHTML = `<div class="message ${type}">${message}</div>`;
    setTimeout(() => messageDiv.innerHTML = '', 5000);
}

// ===== CARROS =====
async function loadCarros() {
    try {
        const response = await fetch(`${API_URL}/carros`);
        const carros = await response.json();

        const tbody = document.getElementById('tbody-carros');

        if (carros.length === 0) {
            tbody.innerHTML = `
                        <tr>
                            <td colspan="5" class="empty-state">
                                <div>
                                    <h3>Nenhum carro cadastrado</h3>
                                    <p>Adicione o primeiro carro usando o formulário acima</p>
                                </div>
                            </td>
                        </tr>
                    `;
            return;
        }

        tbody.innerHTML = carros.map(carro => `
                    <tr>
                        <td>${carro.id}</td>
                        <td>${carro.modelo}</td>
                        <td>${carro.marca}</td>
                        <td>${carro.ano}</td>
                        <td class="actions">
                            <button class="btn-edit" onclick="editCarro(${carro.id})">✏️ Editar</button>
                            <button class="btn-delete" onclick="deleteCarro(${carro.id})">🗑️ Excluir</button>
                        </td>
                    </tr>
                `).join('');
    } catch (error) {
        console.error('Erro ao carregar carros:', error);
        showMessage('carros', 'Erro ao carregar carros!', 'error');
    }
}

document.getElementById('form-carros').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('carro-id').value;
    const modelo = document.getElementById('carro-modelo').value;
    const marca = document.getElementById('carro-marca').value;
    const ano = document.getElementById('carro-ano').value;

    const data = { modelo, marca, ano: parseInt(ano) };

    try {
        const url = id ? `${API_URL}/carros/${id}` : `${API_URL}/carros`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('carros', id ? 'Carro atualizado com sucesso!' : 'Carro adicionado com sucesso!');
            resetFormCarros();
            loadCarros();
        } else {
            showMessage('carros', result.erro || 'Erro ao salvar carro', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('carros', 'Erro ao salvar carro!', 'error');
    }
});

async function editCarro(id) {
    try {
        const response = await fetch(`${API_URL}/carros`);
        const carros = await response.json();
        const carro = carros.find(c => c.id === id);

        if (carro) {
            document.getElementById('carro-id').value = carro.id;
            document.getElementById('carro-modelo').value = carro.modelo;
            document.getElementById('carro-marca').value = carro.marca;
            document.getElementById('carro-ano').value = carro.ano;

            document.getElementById('form-icon-carros').textContent = '✏️';
            document.getElementById('form-title-carros').textContent = 'Editar Carro';
            document.getElementById('btn-submit-carro').textContent = 'Atualizar Carro';
            document.getElementById('btn-cancel-carro').style.display = 'block';

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Erro ao buscar carro:', error);
    }
}

async function deleteCarro(id) {
    if (!confirm('Tem certeza que deseja excluir este carro?')) return;

    try {
        const response = await fetch(`${API_URL}/carros/${id}`, { method: 'DELETE' });
        const result = await response.json();

        if (response.ok) {
            showMessage('carros', 'Carro excluído com sucesso!');
            loadCarros();
        } else {
            showMessage('carros', result.erro || 'Erro ao excluir carro', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('carros', 'Erro ao excluir carro!', 'error');
    }
}

function resetFormCarros() {
    document.getElementById('form-carros').reset();
    document.getElementById('carro-id').value = '';
    document.getElementById('form-icon-carros').textContent = '➕';
    document.getElementById('form-title-carros').textContent = 'Adicionar Novo Carro';
    document.getElementById('btn-submit-carro').textContent = 'Adicionar Carro';
    document.getElementById('btn-cancel-carro').style.display = 'none';
}

document.getElementById('btn-cancel-carro').addEventListener('click', resetFormCarros);

// ===== CLIENTES =====
async function loadClientes() {
    try {
        const response = await fetch(`${API_URL}/clientes`);
        const clientes = await response.json();

        const tbody = document.getElementById('tbody-clientes');

        if (clientes.length === 0) {
            tbody.innerHTML = `
                        <tr>
                            <td colspan="6" class="empty-state">
                                <div>
                                    <h3>Nenhum cliente cadastrado</h3>
                                    <p>Adicione o primeiro cliente usando o formulário acima</p>
                                </div>
                            </td>
                        </tr>
                    `;
            return;
        }

        tbody.innerHTML = clientes.map(cliente => `
                    <tr>
                        <td>${cliente.id}</td>
                        <td>${cliente.nome}</td>
                        <td>${cliente.idade}</td>
                        <td>${cliente.email}</td>
                        <td>${cliente.cpf}</td>
                        <td class="actions">
                            <button class="btn-edit" onclick="editCliente(${cliente.id})">✏️ Editar</button>
                            <button class="btn-delete" onclick="deleteCliente(${cliente.id})">🗑️ Excluir</button>
                        </td>
                    </tr>
                `).join('');
    } catch (error) {
        console.error('Erro ao carregar clientes:', error);
        showMessage('clientes', 'Erro ao carregar clientes!', 'error');
    }
}

document.getElementById('form-clientes').addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('cliente-id').value;
    const nome = document.getElementById('cliente-nome').value;
    const idade = document.getElementById('cliente-idade').value;
    const email = document.getElementById('cliente-email').value;
    const cpf = document.getElementById('cliente-cpf').value;

    const data = { nome, idade: parseInt(idade), email, cpf };

    try {
        const url = id ? `${API_URL}/clientes/${id}` : `${API_URL}/clientes`;
        const method = id ? 'PUT' : 'POST';

        const response = await fetch(url, {
            method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            showMessage('clientes', id ? 'Cliente atualizado com sucesso!' : 'Cliente adicionado com sucesso!');
            resetFormClientes();
            loadClientes();
        } else {
            showMessage('clientes', result.erro || 'Erro ao salvar cliente', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('clientes', 'Erro ao salvar cliente!', 'error');
    }
});

async function editCliente(id) {
    try {
        const response = await fetch(`${API_URL}/clientes`);
        const clientes = await response.json();
        const cliente = clientes.find(c => c.id === id);

        if (cliente) {
            document.getElementById('cliente-id').value = cliente.id;
            document.getElementById('cliente-nome').value = cliente.nome;
            document.getElementById('cliente-idade').value = cliente.idade;
            document.getElementById('cliente-email').value = cliente.email;
            document.getElementById('cliente-cpf').value = cliente.cpf;

            document.getElementById('form-icon-clientes').textContent = '✏️';
            document.getElementById('form-title-clientes').textContent = 'Editar Cliente';
            document.getElementById('btn-submit-cliente').textContent = 'Atualizar Cliente';
            document.getElementById('btn-cancel-cliente').style.display = 'block';

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (error) {
        console.error('Erro ao buscar cliente:', error);
    }
}

async function deleteCliente(id) {
    if (!confirm('Tem certeza que deseja excluir este cliente?')) return;

    try {
        const response = await fetch(`${API_URL}/clientes/${id}`, { method: 'DELETE' });
        const result = await response.json();

        if (response.ok) {
            showMessage('clientes', 'Cliente excluído com sucesso!');
            loadClientes();
        } else {
            showMessage('clientes', result.erro || 'Erro ao excluir cliente', 'error');
        }
    } catch (error) {
        console.error('Erro:', error);
        showMessage('clientes', 'Erro ao excluir cliente!', 'error');
    }
}

function resetFormClientes() {
    document.getElementById('form-clientes').reset();
    document.getElementById('cliente-id').value = '';
    document.getElementById('form-icon-clientes').textContent = '➕';
    document.getElementById('form-title-clientes').textContent = 'Adicionar Novo Cliente';
    document.getElementById('btn-submit-cliente').textContent = 'Adicionar Cliente';
    document.getElementById('btn-cancel-cliente').style.display = 'none';
}

document.getElementById('btn-cancel-cliente').addEventListener('click', resetFormClientes);

// Carregar dados iniciais
loadCarros();
loadClientes();