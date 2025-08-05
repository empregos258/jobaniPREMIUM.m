// Dados de vagas por tipo
const jobsData = {
    basico: [
        {
            id: "b1",
            title: "Ajudante de Construção",
            company: "Construtora Nova Era",
            salary: "5,000 MZN",
            vacancies: 3,
            province: "Maputo",
            type: "Tempo Inteiro",
            posted: "há 2 horas",
            description: "Trabalho em equipe na construção civil, carregar materiais, auxiliar pedreiros.",
            package: "Básico",
            price: 399
        },
        {
            id: "b2",
            title: "Doméstica Residencial",
            company: "Família Silva",
            salary: "4,500 MZN",
            vacancies: 2,
            province: "Matola",
            type: "Tempo Inteiro",
            posted: "há 4 horas",
            description: "Limpeza da casa, lavar roupa, preparar refeições simples.",
            package: "Básico",
            price: 399
        },
        {
            id: "b3",
            title: "Vendedor Ambulante",
            company: "Auto-emprego",
            salary: "4,000 MZN + comissões",
            vacancies: 5,
            province: "Beira",
            type: "Tempo Inteiro",
            posted: "há 6 horas",
            description: "Venda de produtos diversos em locais públicos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b4",
            title: "Auxiliar de Limpeza",
            company: "Empresa de Serviços",
            salary: "4,800 MZN",
            vacancies: 4,
            province: "Nampula",
            type: "Tempo Inteiro",
            posted: "há 8 horas",
            description: "Limpeza de escritórios e espaços comerciais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b5",
            title: "Trabalhador Agrícola",
            company: "Fazenda Moderna",
            salary: "4,200 MZN",
            vacancies: 6,
            province: "Gaza",
            type: "Tempo Inteiro",
            posted: "há 10 horas",
            description: "Plantio, colheita e manutenção de cultivos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b6",
            title: "Ajudante de Cozinha",
            company: "Restaurante Saboroso",
            salary: "4,500 MZN",
            vacancies: 2,
            province: "Inhambane",
            type: "Tempo Inteiro",
            posted: "há 12 horas",
            description: "Preparo de ingredientes e apoio aos cozinheiros.",
            package: "Básico",
            price: 399
        },
        {
            id: "b7",
            title: "Operário de Fábrica",
            company: "Indústria Moderna",
            salary: "5,200 MZN",
            vacancies: 8,
            province: "Sofala",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Operação de máquinas e linha de produção.",
            package: "Básico",
            price: 399
        },
        {
            id: "b8",
            title: "Servente de Pedreiro",
            company: "Construtora Progresso",
            salary: "4,800 MZN",
            vacancies: 3,
            province: "Zambézia",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Auxiliar em obras civis e preparo de materiais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b9",
            title: "Lavador de Carros",
            company: "Lava-Jato Brilho",
            salary: "4,000 MZN",
            vacancies: 2,
            province: "Tete",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Limpeza e lavagem de veículos.",
            package: "Básico",
            price: 399
        },
        {
            id: "b10",
            title: "Ajudante de Armazém",
            company: "Distribuidora Comercial",
            salary: "4,500 MZN",
            vacancies: 4,
            province: "Manica",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Organização e movimentação de mercadorias.",
            package: "Básico",
            price: 399
        },
        {
            id: "b11",
            title: "Guarda de Segurança",
            company: "Empresa de Vigilância",
            salary: "5,500 MZN",
            vacancies: 5,
            province: "Cabo Delgado",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Vigilância de estabelecimentos comerciais.",
            package: "Básico",
            price: 399
        },
        {
            id: "b12",
            title: "Auxiliar de Jardinagem",
            company: "Serviços de Paisagismo",
            salary: "4,200 MZN",
            vacancies: 3,
            province: "Niassa",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Manutenção de jardins e áreas verdes.",
            package: "Básico",
            price: 399
        }
    ],
    formal: [
        {
            id: "f1",
            title: "Motorista Particular",
            company: "Família Fernandes",
            salary: "8,500 MZN",
            vacancies: 1,
            province: "Maputo",
            type: "Tempo Inteiro",
            posted: "há 1 hora",
            description: "Transporte de membros da família, cuidados com o veículo.",
            package: "Formal",
            price: 899
        },
        {
            id: "f2",
            title: "Secretária",
            company: "Escritório de Advocacia",
            salary: "12,000 MZN",
            vacancies: 1,
            province: "Matola",
            type: "Tempo Inteiro",
            posted: "há 3 horas",
            description: "Atendimento ao cliente, organização de documentos, agendamentos.",
            package: "Formal",
            price: 899
        },
        {
            id: "f3",
            title: "Assistente Administrativo",
            company: "Loja de Materiais de Construção",
            salary: "9,500 MZN",
            vacancies: 2,
            province: "Nampula",
            type: "Tempo Inteiro",
            posted: "há 5 horas",
            description: "Controle de estoque, atendimento ao cliente, apoio na gestão.",
            package: "Formal",
            price: 899
        }
    ],
    publico: [
        {
            id: "p1",
            title: "Auxiliar de Saúde",
            company: "Centro de Saúde Municipal",
            salary: "11,000 MZN",
            vacancies: 3,
            province: "Gaza",
            type: "Tempo Inteiro",
            posted: "há 1 dia",
            description: "Apoio aos profissionais de saúde, limpeza e organização do centro.",
            package: "Público",
            price: 599
        },
        {
            id: "p2",
            title: "Assistente Administrativo",
            company: "Escola Secundária",
            salary: "10,500 MZN",
            vacancies: 2,
            province: "Inhambane",
            type: "Tempo Inteiro",
            posted: "há 2 dias",
            description: "Gestão de documentos escolares, atendimento ao público.",
            package: "Público",
            price: 599
        },
        {
            id: "p3",
            title: "Guarda Municipal",
            company: "Câmara Municipal",
            salary: "12,500 MZN",
            vacancies: 5,
            province: "Sofala",
            type: "Tempo Inteiro",
            posted: "há 3 dias",
            description: "Vigilância de espaços públicos, apoio à comunidade.",
            package: "Público",
            price: 599
        }
    ]
};

// Dados de sucessos (pessoas contratadas)
const successStories = [
    {
        name: "Carlos M.",
        job: "Motorista Particular",
        salary: "8,500 MZN",
        province: "Maputo"
    },
    {
        name: "Ana J.",
        job: "Vendedora",
        salary: "5,200 MZN + comissões",
        province: "Nampula"
    },
    {
        name: "Pedro T.",
        job: "Ajudante de Construção",
        salary: "5,000 MZN",
        province: "Gaza"
    },
    {
        name: "Luísa S.",
        job: "Doméstica",
        salary: "4,500 MZN",
        province: "Matola"
    },
    {
        name: "João P.",
        job: "Operário de Fábrica",
        salary: "5,200 MZN",
        province: "Beira"
    },
    {
        name: "Maria K.",
        job: "Atendente",
        salary: "5,500 MZN",
        province: "Inhambane"
    }
];

let selectedJobType = null;
let selectedJob = null;
let selectedPaymentMethod = 'mpesa';

// Mostrar notificação
function showNotification() {
    const notification = document.getElementById('job-notification');
    notification.classList.add('show');
    
    // Fechar automaticamente após 5 segundos
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// Fechar notificação manualmente
function closeNotification() {
    document.getElementById('job-notification').classList.remove('show');
}

// Mostrar seção de tipos de emprego
function showJobTypes() {
    hideAllSections();
    document.getElementById('job-types-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mostrar vagas para um tipo específico
function showJobs(jobType) {
    selectedJobType = jobType;
    hideAllSections();
    
    // Atualizar título da seção de vagas
    let title = '';
    switch(jobType) {
        case 'basico': title = 'VAGAS <span>BÁSICAS</span>'; break;
        case 'formal': title = 'VAGAS <span>FORMAIS</span>'; break;
        case 'publico': title = 'VAGAS <span>PÚBLICAS</span>'; break;
    }
    document.getElementById('jobs-section-title').innerHTML = title;
    
    // Mostrar seção de vagas
    document.getElementById('jobs-section').style.display = 'block';
    
    // Carregar vagas do tipo selecionado
    loadJobs(jobType);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Carregar vagas para o tipo selecionado
function loadJobs(jobType) {
    const container = document.getElementById('jobs-container');
    container.innerHTML = '';
    
    const jobs = jobsData[jobType];
    
    jobs.forEach(job => {
        const card = document.createElement('div');
        card.className = `job-card ${jobType}`;
        card.innerHTML = `
            <div class="job-header">
                <div class="job-title">
                    <h4>${job.title}</h4>
                    <p>${job.company}</p>
                </div>
                <div>
                    <span class="job-salary">${job.salary}</span>
                    <span class="job-vacancies">${job.vacancies} vagas</span>
                </div>
            </div>
            <div class="job-details">
                <span class="job-tag"><i class="fas fa-map-marker-alt"></i> ${job.province}</span>
                <span class="job-tag"><i class="fas fa-clock"></i> ${job.type}</span>
            </div>
            <div class="job-apply">
                <span class="job-posted"><i class="far fa-clock"></i> ${job.posted}</span>
                <button class="apply-btn" onclick="selectJob('${jobType}', '${job.id}')">Candidatar</button>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Selecionar vaga específica e mostrar formulário
function selectJob(jobType, jobId) {
    // Encontrar a vaga selecionada
    const job = jobsData[jobType].find(j => j.id === jobId);
    selectedJob = job;
    
    // Atualizar informações da vaga no formulário
    const jobInfo = document.getElementById('selected-job-info');
    jobInfo.innerHTML = `
        <h4>${job.title}</h4>
        <p><strong>Empresa:</strong> ${job.company}</p>
        <p><strong>Salário:</strong> ${job.salary}</p>
        <p><strong>Localização:</strong> ${job.province}</p>
        <p><strong>Descrição:</strong> ${job.description}</p>
    `;
    
    // Atualizar informações da vaga no pagamento
    const paymentInfo = document.getElementById('payment-job-info');
    paymentInfo.innerHTML = `
        <h4>${job.title}</h4>
        <p><strong>Empresa:</strong> ${job.company}</p>
        <p><strong>Pacote:</strong> ${job.package}</p>
    `;
    
    // Atualizar valores de pagamento
    document.getElementById('payment-package').textContent = job.package;
    document.getElementById('payment-amount').textContent = job.price + ' MZN';
    document.getElementById('payment-total').textContent = job.price + ' MZN';
    
    hideAllSections();
    document.getElementById('application-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Mostrar seção de pagamento
function showPayment() {
    // Validar formulário
    const fullname = document.getElementById('fullname').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const province = document.getElementById('province').value;
    const biFront = document.getElementById('bi-front').files.length;
    const biBack = document.getElementById('bi-back').files.length;
    
    if (!fullname || !phone || !email || !province || !biFront || !biBack) {
        alert('Por favor, preencha todos os campos obrigatórios!');
        return;
    }
    
    hideAllSections();
    document.getElementById('payment-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Selecionar método de pagamento
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Remover classe active de todos os métodos
    document.querySelectorAll('.payment-method').forEach(el => {
        el.classList.remove('active');
    });
    
    // Adicionar classe active ao método selecionado
    event.currentTarget.classList.add('active');
}

// Completar pagamento
);
    
    // Limpar formulário
    document.getElementById('fullname').value = '';
    document.getElementById('phone').value = '';
    document.getElementById('email').value = '';
    document.getElementById('province').value = '';
    document.getElementById('experience').value = '';
    document.getElementById('bi-front-box').innerHTML = `
        <i class="fas fa-camera"></i>
        <p>Clique para enviar</p>
    `;
    document.getElementById('bi-back-box').innerHTML = `
        <i class="fas fa-camera"></i>
        <p>Clique para enviar</p>
    `;
    document.getElementById('cv-box').innerHTML = `
        <i class="fas fa-file-pdf"></i>
        <p>Clique para enviar seu currículo</p>
    `;
}

// Navegação - Voltar para tipos de emprego
function backToJobTypes() {
    hideAllSections();
    document.getElementById('job-types-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navegação - Voltar para vagas
function backToJobs() {
    hideAllSections();
    document.getElementById('jobs-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Navegação - Voltar para aplicação
function backToApplication() {
    hideAllSections();
    document.getElementById('application-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Esconder todas as seções
function hideAllSections() {
    document.getElementById('home-section').style.display = 'none';
    document.getElementById('job-types-section').style.display = 'none';
    document.getElementById('jobs-section').style.display = 'none';
    document.getElementById('application-section').style.display = 'none';
    document.getElementById('payment-section').style.display = 'none';
}

// Configurar upload de arquivos
function setupFileUploads() {
    document.querySelectorAll('.upload-box').forEach(box => {
        const input = box.querySelector('input[type="file"]');
        box.addEventListener('click', () => input.click());
        
        input.addEventListener('change', function() {
            if (this.files.length) {
                box.innerHTML = `
                    <i class="fas fa-check-circle" style="color: var(--success)"></i>
                    <p>${this.files[0].name}</p>
                    <small>Clique para alterar</small>
                `;
            }
        });
    });
}

// Animação dos contadores
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace(/,/g, '');
        const increment = target / speed;
        
        if (count < target) {
            counter.innerText = Math.ceil(count + increment).toLocaleString();
            setTimeout(animateCounters, 1);
        } else {
            counter.innerText = target.toLocaleString();
        }
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Mostrar apenas a seção inicial
    hideAllSections();
    document.getElementById('home-section').style.display = 'flex';
    
    // Mostrar notificação após 3 segundos
    setTimeout(showNotification, 3000);
    
    // Configurações iniciais
    animateCounters();
    setupFileUploads();
});
// NOVA FUNÇÃO DE PAGAMENTO COM A API DA PAYSUITE
function completePayment() {
    const fullname = document.getElementById('fullname').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const province = document.getElementById('province').value;
    const selectedJobTitle = selectedJob?.title || "Candidatura Jobani";
    const amount = selectedJob?.price || 0;

    if (!fullname || !phone || !email || amount <= 0) {
        alert("Dados incompletos ou inválidos. Verifique os campos preenchidos.");
        return;
    }

    const data = {
        name: fullname,
        phone: phone,
        email: email,
        amount: amount,
        description: "Pagamento de candidatura Jobani - " + selectedJobTitle,
        project_code: "401|4BOIhUpRjXO4S9KuwB3JwB425a140wABaT9ZyMsR31f8d888"
    };

    fetch("https://paymente.tech/api/v1/payments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer whsec_baadb307efee17133ec711f6cdb0fe24bd96132c7668c4bc"
        },
        body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(response => {
        if (response && response.checkout_url) {
            window.location.href = response.checkout_url;
        } else {
            alert("Erro ao processar o pagamento. Tente novamente.");
        }
    })
    .catch(error => {
        console.error("Erro ao conectar com Paysuite:", error);
        alert("Falha na conexão com o servidor de pagamento.");
    });
}
