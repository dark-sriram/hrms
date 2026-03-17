const card = document.getElementById("leave-cards");

if (card) {
    const cardData = [
        { id: 1, name: "sssssss", description: "suffering from fever" }
    ];

    card.innerHTML = cardData.map((items) => {
        return `<div class="main-card">
            <h2>${items.name}</h2>
            <p>${items.description}</p>
            <button class="c-button">Accept</button>
        </div>`;
    }).join("");
    card.addEventListener("click", function (e) {
        if (e.target.classList.contains("c-button")) {
            e.target.closest(".main-card").remove();
        }
    });
}


const navBtn = document.getElementById("nav");
if (navBtn) {
    navBtn.addEventListener("click", () => {
        window.location.href = "form.html";
    });
}


emailjs.init("J367Ft-Hc1JA7_n_U");

const sendEmail = async (event) => {
    event.preventDefault();

    try {
        const response = await emailjs.sendForm(
            "service_hbazmmk",
            "template_o3trnqc",
            event.target
        );

        alert("Email Sent Successfully!");
        event.target.reset();

    } catch (error) {
        console.error("Failed:", error);
        alert("Failed to send email");
    }
};

const form = document.getElementById("contact-form");
if (form) {
    form.addEventListener("submit", sendEmail);
}