
// ===================================
// PAGE 1: OPEN THE GIFT
// ===================================

const openGift = document.getElementById("openGift");
const giftBox = document.getElementById("giftBox");

if (openGift && giftBox) {

    function openTheGift() {

        giftBox.style.animation = "none";
        giftBox.style.transform = "scale(1.3) rotate(15deg)";

        // Small opening sound
        playPopSound();

        openGift.disabled = true;
        openGift.textContent = "Opening your surprise...";

        setTimeout(() => {
            window.location.href = "personalize.html";
        }, 1000);
    }

    openGift.addEventListener("click", openTheGift);
    giftBox.addEventListener("click", openTheGift);
}


// ===================================
// SIMPLE POP SOUND USING WEB AUDIO
// ===================================

function playPopSound() {

    try {
        const AudioContext =
            window.AudioContext || window.webkitAudioContext;

        const context = new AudioContext();

        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(
            700,
            context.currentTime
        );

        oscillator.frequency.exponentialRampToValueAtTime(
            120,
            context.currentTime + 0.15
        );

        gain.gain.setValueAtTime(
            0.5,
            context.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.01,
            context.currentTime + 0.15
        );

        oscillator.connect(gain);
        gain.connect(context.destination);

        oscillator.start();
        oscillator.stop(context.currentTime + 0.15);

    } catch (error) {
        console.log("Sound could not play:", error);
    }
}


/// ===================================
// PAGE 2: PERSONALIZATION
// ===================================

const greetingForm = document.getElementById("greetingForm");

if (greetingForm) {
    greetingForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document
            .getElementById("recipientName")
            .value.trim();

        if (!name) {
            alert("Please enter your name.");
            return;
        }

        const greetingUrl = new URL(
            "greeting.html",
            window.location.href
        );

        greetingUrl.searchParams.set("name", name);

        window.location.href = greetingUrl.toString();
    });
}

    
// ===================================
// PAGE 3: DISPLAY PERSONALIZED GREETING
// ===================================

const displayName = document.getElementById("displayName");

if (displayName) {
    const parameters = new URLSearchParams(
        window.location.search
    );

    const name = parameters.get("name") || "A Special Person";

    displayName.textContent = name;
}

// ===================================
// FIREWORKS ANIMATION
// ===================================

function startFireworks() {
    const canvas = document.getElementById("fireworksCanvas");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    class Particle {
        constructor(x, y, color) {
            this.x = x;
            this.y = y;
            this.color = color;

            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 5 + 1;

            this.velocityX = Math.cos(angle) * speed;
            this.velocityY = Math.sin(angle) * speed;

            this.alpha = 1;
            this.decay = Math.random() * 0.015 + 0.008;
            this.radius = Math.random() * 2 + 1;
        }

        update() {
            this.x += this.velocityX;
            this.y += this.velocityY;

            this.velocityY += 0.035;
            this.velocityX *= 0.99;
            this.velocityY *= 0.99;

            this.alpha -= this.decay;
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = Math.max(this.alpha, 0);
            ctx.fillStyle = this.color;

            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();

            ctx.restore();
        }
    }

    function createFirework() {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height * 0.65;

        const colors = [
            "#ff1744",
            "#ffeb3b",
            "#00e5ff",
            "#e040fb",
            "#76ff03",
            "#ff9100",
            "#ffffff"
        ];

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        for (let i = 0; i < 75; i++) {
            particles.push(new Particle(x, y, color));
        }
    }

    let lastFirework = 0;

    function animate(time) {
        ctx.fillStyle = "rgba(9, 0, 24, 0.18)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        if (time - lastFirework > 850) {
            createFirework();
            lastFirework = time;
        }

        particles.forEach((particle, index) => {
            particle.update();
            particle.draw();

            if (particle.alpha <= 0) {
                particles.splice(index, 1);
            }
        });

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
}

// Start the fireworks when the greeting page loads
if (document.getElementById("fireworksCanvas")) {
    startFireworks();
}

// ===================================
// FIREWORKS BACKGROUND SOUND
// ===================================

const fireworksAudio = document.getElementById("fireworksAudio");
const musicButton = document.getElementById("musicButton");

if (fireworksAudio && musicButton) {
    fireworksAudio.volume = 0.65;

    musicButton.textContent = "Enable Fireworks Sound";

    musicButton.addEventListener("click", async () => {
        if (fireworksAudio.paused) {
            try {
                await fireworksAudio.play();
                musicButton.textContent = "Mute Fireworks Sound";
            } catch (error) {
                console.log("Unable to play fireworks sound:", error);
            }
        } else {
            fireworksAudio.pause();
            musicButton.textContent = "Enable Fireworks Sound";
        }
    });
}


// ===================================
// SOCIAL MEDIA SHARING
// ===================================


const shareModal = document.getElementById("shareModal");
const closeShare = document.getElementById("closeShare");
const moreShareOptions = document.getElementById("moreShareOptions");

const greetingLink = window.location.href;

const shareText =
    "Happy New Year 2027! 🎉✨ I have a special New Year greeting for you. Open it here: ";

const completeShareText = shareText + greetingLink;

// Open sharing panel
if (shareButton && shareModal) {
    shareButton.addEventListener("click", () => {
        shareModal.classList.add("active");
    });
}

// Close sharing panel
if (closeShare && shareModal) {
    closeShare.addEventListener("click", () => {
        shareModal.classList.remove("active");
    });
}

// Close when clicking outside the panel
if (shareModal) {
    shareModal.addEventListener("click", (event) => {
        if (event.target === shareModal) {
            shareModal.classList.remove("active");
        }
    });
}

// Copy greeting link
async function copyGreetingLink() {
    try {
        await navigator.clipboard.writeText(greetingLink);
        alert("Greeting link copied successfully!");
    } catch (error) {
        const temporaryInput = document.createElement("textarea");
        temporaryInput.value = greetingLink;
        document.body.appendChild(temporaryInput);
        temporaryInput.select();
        document.execCommand("copy");
        temporaryInput.remove();

        alert("Greeting link copied!");
    }
}

// Social media sharing
document.querySelectorAll("[data-share]").forEach(button => {

    button.addEventListener("click", async () => {

        const platform = button.dataset.share;

        let shareUrl = "";

        switch (platform) {

            case "whatsapp":
                shareUrl = "https://wa.me/?text=" +
                    encodeURIComponent(completeShareText);
                break;

            case "facebook":
                shareUrl = "https://www.facebook.com/sharer/sharer.php?u=" +
                    encodeURIComponent(greetingLink);
                break;

            case "telegram":
                shareUrl = "https://t.me/share/url?url=" +
                    encodeURIComponent(greetingLink) +
                    "&text=" + encodeURIComponent(shareText);
                break;

            case "twitter":
                shareUrl = "https://twitter.com/intent/tweet?text=" +
                    encodeURIComponent(shareText) +
                    "&url=" + encodeURIComponent(greetingLink);
                break;

            case "linkedin":
                shareUrl = "https://www.linkedin.com/sharing/share-offsite/?url=" +
                    encodeURIComponent(greetingLink);
                break;

            case "email":
                shareUrl = "mailto:?subject=" +
                    encodeURIComponent("Happy New Year 2027!") +
                    "&body=" + encodeURIComponent(completeShareText);
                break;

            case "instagram":
                await copyGreetingLink();
                window.open("https://www.instagram.com/", "_blank");
                alert("Your greeting link is copied. Paste it into your Instagram message or profile.");
                shareModal.classList.remove("active");
                return;

            case "copy":
                await copyGreetingLink();
                shareModal.classList.remove("active");
                return;
        }

        if (shareUrl) {
            window.open(shareUrl, "_blank", "noopener,noreferrer");
        }

        shareModal.classList.remove("active");

    });

});

// More Apps: opens the device's native sharing menu
if (moreShareOptions) {

    moreShareOptions.addEventListener("click", async () => {

        if (navigator.share) {

            try {
                await navigator.share({
                    title: "Happy New Year 2027!",
                    text: shareText,
                    url: greetingLink
                });

            } catch (error) {
                if (error.name !== "AbortError") {
                    console.log("Sharing failed:", error);
                }
            }

        } else {
            await copyGreetingLink();
            alert("Link copied. You can paste it into OneNote or another app.");
        }

        shareModal.classList.remove("active");

    });

}

