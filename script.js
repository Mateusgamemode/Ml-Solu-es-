// Configurações editáveis
const WHATSAPP_NUMBER = "5515996565249";

function createWhatsAppLink(message) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Todos os links marcados com data-wa usam o número configurado acima.
document.querySelectorAll("[data-wa]").forEach((link) => {
    link.href = createWhatsAppLink(link.dataset.wa);
    link.target = "_blank";
    link.rel = "noopener";
});

// Produtos exibidos no catálogo
const PRODUCT_IMAGES = [
    "imagens/Aquecedor Branco Moderno em Estúdio.png",
    "",
    "imagens/Sistema solar de aquecimento de água.png",
    ""
];

const PRODUCTS = [
    ["Aquecedor a gás", "Aquecimento de água para residências e comércios."],
    ["Aquecedor de passagem", "Água quente sob demanda, sem reservatório."],
    ["Aquecedor solar", "Aproveita a energia do sol para aquecer a água."],
    ["Boiler", "Reservatório para armazenar água aquecida."]
];

function createProductIllustration(content) {
    return `
        <svg viewBox="0 0 400 300" aria-hidden="true">
            <ellipse cx="200" cy="268" rx="95" ry="10" fill="#000" opacity=".3"/>
            ${content}
        </svg>
    `;
}

const PRODUCT_ARTWORK = [
    createProductIllustration(`<rect x="145" y="40" width="110" height="215" rx="22" fill="#e9eef6"/><rect x="145" y="40" width="38" height="215" rx="19" fill="#fff" opacity=".5"/><path d="M200 70c8 14 22 20 22 38a22 22 0 0 1-44 0c0-8 5-14 9-18 1 8 5 12 9 12-1-12-4-20 4-32z" fill="#ff7a1a"/><circle cx="200" cy="175" r="16" fill="#223457" stroke="#ff7a1a" stroke-width="4"/><rect x="170" y="212" width="60" height="8" rx="4" fill="#c5cfdf"/><rect x="165" y="255" width="12" height="22" fill="#8d9bb5"/><rect x="223" y="255" width="12" height="22" fill="#8d9bb5"/>`),
    createProductIllustration(`<rect x="170" y="16" width="60" height="16" rx="4" fill="#aab6cc"/><rect x="140" y="30" width="120" height="225" rx="12" fill="#f3f5f9"/><rect x="156" y="60" width="88" height="46" rx="6" fill="#16264a"/><text x="200" y="92" font-size="22" text-anchor="middle" fill="#ff7a1a" font-family="Archivo,sans-serif" font-weight="700">38°</text><circle cx="175" cy="150" r="14" fill="#cfd7e6"/><circle cx="225" cy="150" r="14" fill="#cfd7e6"/><rect x="156" y="195" width="88" height="6" rx="3" fill="#d6dce9"/><rect x="160" y="255" width="10" height="22" fill="#8d9bb5"/><rect x="195" y="255" width="10" height="22" fill="#8d9bb5"/><rect x="230" y="255" width="10" height="22" fill="#8d9bb5"/>`),
    createProductIllustration(`<circle cx="335" cy="42" r="18" fill="#ff7a1a"/><path d="M150 205L135 262M270 205L285 262" stroke="#8d9bb5" stroke-width="8"/><polygon points="95,205 140,75 335,75 290,205" fill="#1f45a0" stroke="#9db6e8" stroke-width="3"/><path d="M125 118H320M110 162H305M205 75L160 205M270 75L225 205" stroke="#9db6e8" stroke-width="2"/>`),
    createProductIllustration(`<defs><linearGradient id="boiler-gradient" x1="0" x2="1"><stop offset="0" stop-color="#8d9bb5"/><stop offset=".4" stop-color="#f1f4f9"/><stop offset="1" stop-color="#9aa8c2"/></linearGradient></defs><rect x="180" y="22" width="14" height="26" fill="#8d9bb5"/><rect x="208" y="22" width="14" height="26" fill="#8d9bb5"/><rect x="135" y="45" width="130" height="210" rx="26" fill="url(#boiler-gradient)"/><rect x="170" y="110" width="60" height="30" rx="5" fill="#16264a"/><circle cx="200" cy="190" r="12" fill="#ff7a1a"/>`)
];

const productTrack = document.getElementById("tr");
const productDots = document.getElementById("dt");

PRODUCTS.forEach((product, index) => {
    const [name, description, features = []] = product;
    const image = PRODUCT_IMAGES[index]
        ? `<img class="pi" src="${PRODUCT_IMAGES[index]}" alt="${name}" loading="lazy" width="400" height="300">`
        : `<div class="ph art" role="img" aria-label="Ilustração: ${name}">${PRODUCT_ARTWORK[index] || "Foto do equipamento (a enviar)"}</div>`;
    const featuresMarkup = features.length
        ? `<ul class="ft">${features.map((feature) => `<li>${feature}</li>`).join("")}</ul>`
        : "";

    productTrack.insertAdjacentHTML("beforeend", `
        <article class="pc">
            ${image}
            <h3>${name}</h3>
            <p>${description}</p>
            ${featuresMarkup}
            <a class="btn g" target="_blank" rel="noopener"
               href="${createWhatsAppLink(`Olá! Quero informações sobre: ${name}`)}">
                Pedir informações
            </a>
        </article>
    `);
    productDots.insertAdjacentHTML("beforeend", "<i></i>");
});

function getProductStep() {
    return productTrack.firstElementChild.offsetWidth + 18;
}

document.getElementById("nx").addEventListener("click", () => {
    productTrack.scrollBy({ left: getProductStep(), behavior: "smooth" });
});

document.getElementById("pv").addEventListener("click", () => {
    productTrack.scrollBy({ left: -getProductStep(), behavior: "smooth" });
});

function updateProductDots() {
    const activeIndex = Math.min(
        PRODUCTS.length - 1,
        Math.round(productTrack.scrollLeft / getProductStep())
    );

    [...productDots.children].forEach((dot, index) => {
        dot.classList.toggle("on", index === activeIndex);
    });
}

productTrack.addEventListener("scroll", updateProductDots);
updateProductDots();

// Perguntas frequentes
const FAQ_ITEMS = [
    ["Quais regiões vocês atendem?", "A região de atendimento será confirmada aqui. Pergunte pelo WhatsApp se atendemos no seu endereço."],
    ["Qual o prazo para atendimento?", "O prazo depende do serviço e da agenda. Informamos na avaliação, antes de você aprovar o orçamento."],
    ["Como solicitar um orçamento?", "Chame pelo WhatsApp ou preencha o formulário de contato. Descrevemos o serviço, avaliamos e enviamos a proposta."],
    ["Vocês oferecem garantia?", "As condições de garantia variam conforme o serviço e são combinadas no orçamento."],
    ["Vocês fazem só aquecedores?", "Não. Também atuamos com hidráulica, área civil, obras, reformas e manutenção em geral."]
];

const faqContainer = document.getElementById("fq");

FAQ_ITEMS.forEach(([question, answer], index) => {
    faqContainer.insertAdjacentHTML("beforeend", `
        <button class="qb" aria-expanded="false" aria-controls="answer-${index}">
            ${question}
        </button>
        <div class="ans" id="answer-${index}">
            <div><p>${answer}</p></div>
        </div>
    `);
});

faqContainer.addEventListener("click", (event) => {
    const button = event.target.closest(".qb");
    if (!button) return;

    const shouldOpen = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(shouldOpen));
    button.nextElementSibling.classList.toggle("o", shouldOpen);
});

// Carrossel do topo
const heroTrack = document.getElementById("ht");
const heroDots = document.getElementById("hd");
const heroCarousel = document.querySelector(".hc");
const heroSlides = [...heroTrack.children];
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let activeHeroIndex = 0;
let heroAutoplay;

heroSlides.forEach(() => {
    heroDots.insertAdjacentHTML("beforeend", "<i aria-hidden='true'></i>");
});

function showHeroSlide(index) {
    activeHeroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeHeroIndex;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", String(!isActive));
    });

    [...heroDots.children].forEach((dot, dotIndex) => {
        dot.classList.toggle("on", dotIndex === activeHeroIndex);
    });
}

function startHeroAutoplay() {
    window.clearInterval(heroAutoplay);

    if (prefersReducedMotion.matches) return;

    heroAutoplay = window.setInterval(() => {
        if (
            document.hidden ||
            heroCarousel.matches(":hover") ||
            heroCarousel.matches(":focus-within")
        ) {
            return;
        }

        showHeroSlide(activeHeroIndex + 1);
    }, 5500);
}

document.getElementById("hn").addEventListener("click", () => {
    showHeroSlide(activeHeroIndex + 1);
});

document.getElementById("hp").addEventListener("click", () => {
    showHeroSlide(activeHeroIndex - 1);
});

showHeroSlide(activeHeroIndex);
startHeroAutoplay();

// Janela de atendimento pelo WhatsApp
const ATTENDANTS = [
    ["Atendente 1 (nome a confirmar)", "Orçamentos e serviços", WHATSAPP_NUMBER],
    ["Atendente 2 (nome a confirmar)", "Dúvidas e suporte", WHATSAPP_NUMBER]
];

const whatsappButton = document.getElementById("wab");
const whatsappPanel = document.getElementById("wap");
const whatsappClose = document.getElementById("wax");
const attendantsContainer = document.getElementById("wal");

ATTENDANTS.forEach(([name, role, number]) => {
    attendantsContainer.insertAdjacentHTML("beforeend", `
        <a class="wi" target="_blank" rel="noopener"
           href="https://wa.me/${number}?text=${encodeURIComponent("Olá! Gostaria de falar sobre um orçamento.")}">
            <span class="av">${name.charAt(0)}</span>
            <span><b>${name}</b><small>${role}</small></span>
        </a>
    `);
});

function toggleWhatsAppPanel(shouldOpen) {
    whatsappPanel.hidden = !shouldOpen;
    whatsappButton.setAttribute("aria-expanded", String(shouldOpen));
}

whatsappButton.addEventListener("click", () => {
    toggleWhatsAppPanel(whatsappPanel.hidden);
});

whatsappClose.addEventListener("click", () => {
    toggleWhatsAppPanel(false);
    whatsappButton.focus();
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !whatsappPanel.hidden) {
        toggleWhatsAppPanel(false);
        whatsappButton.focus();
    }
});

document.addEventListener("click", (event) => {
    const clickedOutside =
        !whatsappPanel.hidden &&
        !whatsappPanel.contains(event.target) &&
        !whatsappButton.contains(event.target);

    if (clickedOutside) {
        toggleWhatsAppPanel(false);
    }
});

// Menu mobile
const navigation = document.getElementById("nav");
const menuButton = document.getElementById("bg");

menuButton.addEventListener("click", () => {
    const shouldOpen = navigation.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(shouldOpen));
    menuButton.setAttribute("aria-label", shouldOpen ? "Fechar menu" : "Abrir menu");
});

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
    });
});

// Destaque do item de menu correspondente à seção visível
const navigationLinks = [...navigation.querySelectorAll("a")];
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navigationLinks.forEach((link) => {
            link.classList.toggle("on", link.getAttribute("href") === `#${entry.target.id}`);
        });
    });
}, { rootMargin: "-45% 0px -50% 0px" });

document.querySelectorAll("main section").forEach((section) => {
    sectionObserver.observe(section);
});

// Formulário de contato
const contactForm = document.getElementById("f");
const nameInput = document.getElementById("n");
const phoneInput = document.getElementById("t");
const serviceInput = document.getElementById("s");
const urgencyInput = document.getElementById("u");
const messageInput = document.getElementById("m");
const formError = document.getElementById("er");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const phone = phoneInput.value.replace(/\D/g, "");

    if (name.length < 3) {
        formError.textContent = "Informe seu nome.";
        nameInput.focus();
        return;
    }

    if (phone.length < 10 || phone.length > 11) {
        formError.textContent = "Informe o telefone com DDD.";
        phoneInput.focus();
        return;
    }

    formError.textContent = "";

    const message = [
        "Olá! Gostaria de solicitar um orçamento.",
        `Nome: ${name}`,
        `Telefone: ${phoneInput.value}`,
        `Serviço: ${serviceInput.value}`,
        `Urgência: ${urgencyInput.value}`,
        messageInput.value ? `Mensagem: ${messageInput.value}` : ""
    ].filter(Boolean).join("\n");

    window.open(createWhatsAppLink(message), "_blank", "noopener");
});
