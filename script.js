document.addEventListener("DOMContentLoaded", () => {
    initParticles();
    
    // Audio Control
    const bgm = document.getElementById("bgm");
    const audioToggle = document.getElementById("audio-toggle");
    const volumeCtrl = document.getElementById("volume");
    let audioPlaying = false;

    function playAudio() {
        if (!audioPlaying) {
            bgm.volume = volumeCtrl.value;
            bgm.play().catch(()=>console.log("Audio autoplay blocked."));
            audioPlaying = true;
            audioToggle.innerText = "🔊 Playing";
        }
    }

    document.body.addEventListener("click", playAudio, { once: true });
    
    audioToggle.addEventListener("click", () => {
        if (bgm.paused) { bgm.play(); audioToggle.innerText = "🔊 Playing"; }
        else { bgm.pause(); audioToggle.innerText = "🔈 Paused"; }
    });

    volumeCtrl.addEventListener("input", (e) => { bgm.volume = e.target.value; });

    // Utility: Switch Scenes
    function switchScene(fromId, toId) {
        const from = document.getElementById(fromId);
        const to = document.getElementById(toId);
        from.style.opacity = '0';
        setTimeout(() => {
            from.classList.add('hidden');
            from.classList.remove('active');
            to.classList.remove('hidden');
            to.classList.add('active');
            setTimeout(() => to.style.opacity = '1', 50);
        }, 1500);
    }

    // Typing Effect Function
    async function typeText(elementId, lines, delay = 1000) {
        const el = document.getElementById(elementId);
        el.innerHTML = "";
        for (let i = 0; i < lines.length; i++) {
            const span = document.createElement("div");
            el.appendChild(span);
            for (let char of lines[i]) {
                span.innerHTML += char;
                await new Promise(r => setTimeout(r, 50));
            }
            await new Promise(r => setTimeout(r, delay));
        }
    }

    // Sequence 0: Intro -> Galaxy
    const introLines = [
        "Connecting to another universe...", 
        "Searching...", 
        "Connection Established...", 
        "Loading memories... 100%", 
        "Loading future... 100%", 
        "Loading heart... 100%"
    ];
    
    setTimeout(async () => {
        await typeText("intro-text", introLines, 400);
        setTimeout(() => {
            switchScene("scene-intro", "scene-galaxy");
            startGalaxySequence();
        }, 1000);
    }, 1000);

    // Sequence 1: Galaxy -> Universes
    async function startGalaxySequence() {
        const galaxyLines = [
            "There are billions of people.",
            "Millions of stories.",
            "Infinite universes.",
            "...",
            "But...",
            "I was only looking for one."
        ];
        await typeText("galaxy-text", galaxyLines, 800);
        document.getElementById("begin-journey").classList.remove("hidden");
    }

    document.getElementById("begin-journey").addEventListener("click", () => {
        switchScene("scene-galaxy", "scene-universes");
    });

    // Sequence 2: Universes -> Garden
    document.getElementById("enter-universe").addEventListener("click", async () => {
        switchScene("scene-universes", "scene-garden");
        await typeText("garden-text", ["Hi Tannu ❤️", "I built this little universe", "just for you."], 1000);
        setTimeout(() => {
            document.getElementById("garden-text").style.display = 'none';
            document.getElementById("restaurant-view").classList.remove("hidden");
        }, 2000);
    });

    // Sequence 4: Chair Click -> Gallery
    document.getElementById("tannu-chair").addEventListener("click", function() {
        this.innerHTML = "Reserved For<br>Tannu ❤️";
        this.classList.add("filled");
        setTimeout(() => {
            document.getElementById("next-to-gallery").classList.remove("hidden");
        }, 1000);
    });

    document.getElementById("next-to-gallery").addEventListener("click", () => {
        switchScene("scene-garden", "scene-gallery");
    });

    // Sequence 5: Gallery -> Proposal
    document.getElementById("next-to-proposal").addEventListener("click", () => {
        switchScene("scene-gallery", "scene-proposal");
    });

    // Sequence 6: No Button Logic (Fixed for Mobile Boundaries)
    const btnNo = document.getElementById("btn-no");
    const btnYes = document.getElementById("btn-yes");
    const noTexts = [
        "Pakka? 🥺", "Sachiii? 😭", "Ek baar aur soch ❤️", 
        "Pizza meri taraf se 🍕", "Chocolate bhi 🍫", "Pretty Please 🥹", 
        "Tannuuuu ❤️", "Life without you is boring 🥲", "No unavailable 😂", "Fine..."
    ];
    let noClicks = 0;
    let yesScale = 1;

    function moveNoBtn(e) {
        if (noClicks >= noTexts.length) return;
        
        // Ensure the button stays within the actual screen width/height minus padding
        const maxX = window.innerWidth - btnNo.clientWidth - 40;
        const maxY = window.innerHeight - btnNo.clientHeight - 40;
        
        const x = Math.max(20, Math.random() * maxX);
        const y = Math.max(20, Math.random() * maxY);
        
        btnNo.style.position = 'fixed';
        btnNo.style.left = `${x}px`;
        btnNo.style.top = `${y}px`;
        
        btnNo.innerText = noTexts[noClicks];
        noClicks++;
        
        yesScale += 0.15; // Slightly slower scaling so it doesn't overflow mobile
        btnYes.style.transform = `scale(${yesScale})`;
        
        if (noClicks === noTexts.length) {
            btnNo.innerText = "YES ❤️";
            btnNo.style.background = "linear-gradient(135deg, var(--primary), var(--rose-gold))";
            btnNo.removeEventListener('mouseover', moveNoBtn);
            btnNo.removeEventListener('touchstart', moveNoBtn);
            btnNo.addEventListener('click', triggerYes);
        }
    }

    btnNo.addEventListener("mouseover", moveNoBtn);
    btnNo.addEventListener("touchstart", (e) => {
        e.preventDefault(); // Prevents accidental scrolling while chasing the button on mobile
        moveNoBtn();
    }, {passive: false});

    // Sequence 7: Yes Clicked -> Planner
    function triggerYes() {
        createConfetti();
        btnNo.style.display = 'none';
        btnYes.innerText = "I knew it! ❤️";
        setTimeout(() => { switchScene("scene-proposal", "scene-planner"); }, 2500);
    }
    btnYes.addEventListener("click", triggerYes);

    // Sequence 8: Date Planner Logic
    const activities = document.querySelectorAll(".activity-card");
    const selectedActivities = new Set();
    
    activities.forEach(card => {
        card.addEventListener("click", () => {
            const val = card.dataset.value;
            if (selectedActivities.has(val)) {
                selectedActivities.delete(val);
                card.classList.remove("selected");
            } else {
                selectedActivities.add(val);
                card.classList.add("selected");
            }
            document.getElementById("hidden-activities").value = Array.from(selectedActivities).join(", ");
        });
    });

    // Sequence 10: Form Submission
    const form = document.getElementById("date-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        document.getElementById("hidden-timestamp").value = new Date().toISOString();
        const submitBtn = document.getElementById("submit-btn");
        const loadingState = document.getElementById("loading-state");
        const progress = document.querySelector(".progress");
        const loadingText = document.getElementById("loading-text");
        
        submitBtn.classList.add("hidden");
        loadingState.classList.remove("hidden");

        // Faking progress while submitting
        let w = 0;
        const msg = ["Saving memories...", "Finding best universe...", "Almost done..."];
        let msgIdx = 0;
        
        const int = setInterval(() => {
            w += Math.random() * 15;
            if(w > 90) w = 90; 
            progress.style.width = `${w}%`;
            if (w % 30 < 15 && msgIdx < msg.length) {
                loadingText.innerText = msg[msgIdx++];
            }
        }, 500);

        const formData = new FormData(form);
        
        fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            clearInterval(int);
            progress.style.width = "100%";
            loadingText.innerText = "Timeline Locked ❤️";
            setTimeout(() => { switchScene("scene-planner", "scene-final"); }, 1500);
        })
        .catch(error => {
            clearInterval(int);
            loadingText.innerText = "Error. But our love is strong. Moving on...";
            setTimeout(() => { switchScene("scene-planner", "scene-final"); }, 1500);
        });
    });

    // Final Scene Envelope
    document.getElementById("envelope").addEventListener("click", function() {
        this.classList.toggle("open");
    });

    // Particle System
    function initParticles() {
        const container = document.getElementById("particle-container");
        for (let i = 0; i < 50; i++) {
            let p = document.createElement("div");
            p.classList.add("particle");
            p.style.left = `${Math.random() * 100}vw`;
            p.style.width = `${Math.random() * 4 + 1}px`;
            p.style.height = p.style.width;
            p.style.animationDuration = `${Math.random() * 10 + 5}s`;
            p.style.animationDelay = `${Math.random() * 5}s`;
            container.appendChild(p);
        }
    }

    function createConfetti() {
        const colors = ['#ff6b81', '#ffd3b6', '#b76e79', '#ffffff'];
        for (let i = 0; i < 100; i++) {
            let c = document.createElement("div");
            c.style.position = 'fixed';
            c.style.width = '10px';
            c.style.height = '10px';
            c.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            c.style.left = `${Math.random() * 100}vw`;
            c.style.top = '-10px';
            c.style.zIndex = '9999';
            c.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(c);
            
            let destY = window.innerHeight + 10;
            let destX = (Math.random() - 0.5) * 300;
            
            c.animate([
                { transform: `translate3d(0,0,0) rotate(0deg)`, opacity: 1 },
                { transform: `translate3d(${destX}px, ${destY}px, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
            ], {
                duration: Math.random() * 2000 + 1500,
                easing: 'cubic-bezier(.37,0,.63,1)'
            }).onfinish = () => c.remove();
        }
    }
});