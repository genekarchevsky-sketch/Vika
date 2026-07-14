// Interactive Comic Book Photo Album Coordinator
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initialize Audio Synthesizer
    const audio = new ItalyChaseAudioSynth();
    
    // 2. Comic Album Database (9 Slides)
    const slides = [
        {
            image: 'slide_1_cover.png',
            caption: 'Відпустка 2026. Італія.',
            date: '13 Липня, 2026',
            diary: 'Ми нарешті прибули до Італії! Гори, сонце, неймовірний запах свіжої кави та озеро Гарда. Прекрасний початок нашої сімейної подорожі! Все було спокійно, Максим-фантастичний їв джелато, а ми з Вікторією-прекрасною планували маршрут. Але раптом...',
            dialogues: [],
            bubbles: [],
            sfx: 'bell'
        },
        {
            image: 'slide_2_garda.png',
            caption: 'Знахідка на озері Гарда',
            date: '13 Липня, 2026',
            diary: 'Максим-фантастичний доїдав своє фірмове італійське морозиво і раптом щось металево дзенькнуло на дні стаканчика. Він дістав стару золоту монету з таємничим гравіюванням! Іван-чудовий здивовано оглянув знахідку, яка повністю переверне нашу подорож...',
            dialogues: [
                { speaker: 'Іван-чудовий', text: '«Хм, що це за дивний символ?»', class: 'speaker-father' },
                { speaker: 'Максим-фантастичний', text: '«Тату! Я знайшов секретну монету!»', class: 'speaker-son' }
            ],
            bubbles: [
                { speaker: 'Іван-чудовий', text: 'Хм, що це за символ?', x: 18, y: 70, type: 'pointer-bl', class: 'speaker-father' },
                { speaker: 'Максим-фантастичний', text: 'Тату! Я знайшов секретну монету!', x: 60, y: 35, type: 'pointer-br', class: 'speaker-son' }
            ],
            sfx: 'portal'
        },
        {
            image: 'slide_3_villains.png',
            caption: 'Поява Переслідувачів',
            date: '13 Липня, 2026',
            diary: 'Не встигли ми роздивитися монету, як біля нашого столика з шаленим вереском зупинилися дві чорні вінтажні Alfa Romeo. З машин вийшли стильні люди в чорних костюмах, наставили біноклі та вказали пальцем на нас. Вони полюють за монетою!',
            dialogues: [
                { speaker: 'Вікторія-прекрасна', text: '«Обережно! Тут щось дуже дивне...»', class: 'speaker-mother' },
                { speaker: 'Лиходій', text: '«Мамма міа! Монета у них!»', class: 'speaker-villain' }
            ],
            bubbles: [
                { speaker: 'Вікторія-прекрасна', text: 'Обережно! Тут щось дуже дивне...', x: 25, y: 40, type: 'pointer-bl', class: 'speaker-mother' },
                { speaker: 'Лиходій', text: 'Мамма міа! Монета у них!', x: 65, y: 65, type: 'pointer-br', class: 'speaker-villain' }
            ],
            sfx: 'screech'
        },
        {
            image: 'slide_4_venice.png',
            caption: 'Погоня у Венеції',
            date: '14 Липня, 2026',
            diary: 'Ми швидко схопили орендовані Веспи й рвонули вперед! Переслідувачі не відставали. Ми мчали крізь вузькі вулички, а потім заїхали у Венецію. Іван-чудовий на червоній Веспі злетів над каналом, перелітаючи міст та розганяючи гондоли!',
            dialogues: [
                { speaker: 'Іван-чудовий', text: '«Ну що, команда! Пригода тільки починається!»', class: 'speaker-father' },
                { speaker: 'Вікторія-прекрасна', text: '«Гонитва триває!»', class: 'speaker-mother' }
            ],
            bubbles: [
                { speaker: 'Іван-чудовий', text: 'Ну що, команда! Пригода тільки починається!', x: 18, y: 35, type: 'pointer-bl', class: 'speaker-father' },
                { speaker: 'Вікторія-прекрасна', text: 'Гонитва триває!', x: 60, y: 60, type: 'pointer-br', class: 'speaker-mother' }
            ],
            sfx: 'splash'
        },
        {
            image: 'slide_5_symbols.png',
            caption: 'Розгадка таємних знаків',
            date: '14 Липня, 2026',
            diary: 'Поки Іван-чудовий маневрував на шаленій швидкості, Вікторія-прекрасна однією рукою тримала монету проти сонця й розшифровувала викарбувані знаки. Максим-фантастичний реготав від вітру і показував дорогу швидше за будь-який навігатор!',
            dialogues: [
                { speaker: 'Вікторія-прекрасна', text: '«На монеті викарбувано шлях до таємного села!»', class: 'speaker-mother' },
                { speaker: 'Максим-фантастичний', text: '«Я знаю, куди нам їхати!»', class: 'speaker-son' }
            ],
            bubbles: [
                { speaker: 'Вікторія-прекрасна', text: 'На монеті викарбувано шлях до таємного села!', x: 50, y: 25, type: 'pointer-bl', class: 'speaker-mother' },
                { speaker: 'Максим-фантастичний', text: 'Я знаю, куди нам їхати!', x: 20, y: 60, type: 'pointer-br', class: 'speaker-son' }
            ],
            sfx: 'portal'
        },
        {
            image: 'slide_6_chase.png',
            caption: 'Шалений дрифт у Римі',
            date: '14 Липня, 2026',
            diary: 'Ми пролетіли повз римський Колізей! Іван-чудовий зробив крутий комедійний занос біля вуличного ринку. Злодії врізалися в ящики з овочами, піци полетіли в повітря, а здивовані італійські бабусі махали нам руками з балконів!',
            dialogues: [
                { speaker: 'Іван-чудовий', text: '«У нашої сім\'ї завжди є план... майже завжди!»', class: 'speaker-father' },
                { speaker: 'Лиходій', text: '«Мамма міа! Вони знову втекли!»', class: 'speaker-villain' }
            ],
            bubbles: [
                { speaker: 'Іван-чудовий', text: 'У нашої сім\'ї завжди є план... майже завжди!', x: 22, y: 35, type: 'pointer-bl', class: 'speaker-father' },
                { speaker: 'Лиходій', text: 'Мамма міа! Вони знову втекли!', x: 62, y: 70, type: 'pointer-br', class: 'speaker-villain' }
            ],
            sfx: 'screech'
        },
        {
            image: 'slide_7_village.png',
            caption: 'Тосканське село на заході сонця',
            date: '15 Липня, 2026',
            diary: 'Ми звернули на затишну ґрунтову дорогу серед кипарисів. Гонитва вщухла, і we заїхали в мальовниче село. Небо палало золотим кольором заходу сонця. На площі біля ресторану на нас чекав сивий усміхнений шеф-кухар у ковпаку...',
            dialogues: [
                { speaker: 'Максим-фантастичний', text: '«Ми приїхали! Це тут!»', class: 'speaker-son' },
                { speaker: 'Шеф-кухар', text: '«Вітаю, мандрівники! Ви знайшли секретне місце.»', class: 'speaker-chef' }
            ],
            bubbles: [
                { speaker: 'Максим-фантастичний', text: 'Ми приїхали! Це тут!', x: 18, y: 40, type: 'pointer-bl', class: 'speaker-son' },
                { speaker: 'Шеф-кухар', text: 'Вітаю, мандрівники! Ви знайшли це місце.', x: 55, y: 65, type: 'pointer-br', class: 'speaker-chef' }
            ],
            sfx: 'bell'
        },
        {
            image: 'slide_8_chef.png',
            caption: 'Найцінніший Скарб',
            date: '15 Липня, 2026',
            diary: 'Монета виявилася ключем від старовинного замка кулінарної книги! Скарб — це секретний рецепт сімейної італійської піци. Лиходії, що нас наздогнали, забули про ворожнечу й сіли разом вечеряти. Бо найбільший скарб — це родина, пригоди та піца!',
            dialogues: [
                { speaker: 'Шеф-кухар', text: '«Sometimes the greatest treasure is family.»', class: 'speaker-chef' },
                { speaker: 'Максим-фантастичний', text: '«Ми справжня команда!»', class: 'speaker-son' },
                { speaker: 'Вікторія-прекрасна', text: '«Разом ми можемо все.»', class: 'speaker-mother' },
                { speaker: 'Іван-чудовий', text: '«Італія, ми ще повернемось!»', class: 'speaker-father' }
            ],
            bubbles: [
                { speaker: 'Шеф-кухар', text: 'Sometimes the greatest treasure is family.', x: 45, y: 22, type: 'pointer-bl', class: 'speaker-chef' },
                { speaker: 'Максим-фантастичний', text: 'Ми справжня команда!', x: 15, y: 55, type: 'pointer-br', class: 'speaker-son' }
            ],
            sfx: 'cheer'
        },
        {
            image: 'slide_9_birthday.png',
            caption: 'День народження нашої Мами!',
            date: '15 Липня, 2026',
            diary: 'Сьогодні особливий день — день народження нашої коханої мами! Ми з Максимом-фантастичним таємно домовилися з шеф-кухарем, і коли в ресторані згасло світло, винесли великий святковий торт із палаючими свічками. Вікторія-прекрасна була така щаслива і здивована! А ми з сином дивилися на неї з гордістю та величезним восхищенням. Наша кохана Вікторія-прекрасна — справжнє серце нашої команди, і цей італійський день народження ми запам\'ятаємо назавжди!',
            dialogues: [
                { speaker: 'Іван-чудовий', text: '«З днем народження, наша найкраща матуся!»', class: 'speaker-father' },
                { speaker: 'Максим-фантастичний', text: '«Ти наша супергероїня!»', class: 'speaker-son' },
                { speaker: 'Вікторія-прекрасна', text: '«Це найкращий день народження в моєму житті!»', class: 'speaker-mother' }
            ],
            bubbles: [
                { speaker: 'Іван-чудовий', text: 'З днем народження, наша найкраща матуся!', x: 22, y: 25, type: 'pointer-bl', class: 'speaker-father' },
                { speaker: 'Максим-фантастичний', text: 'Ти наша супергероїня!', x: 52, y: 58, type: 'pointer-br', class: 'speaker-son' }
            ],
            sfx: 'cheer'
        }
    ];

    // 3. State Variables
    let currentPage = 0;
    let slideshowInterval = null;
    let isSlideshowPlaying = false;
    let audioEnabled = false;
    
    // 4. UI Elements Binds
    const polaroidFrame = document.getElementById("polaroidFrame");
    const polaroidImage = document.getElementById("polaroidImage");
    const polaroidCaption = document.getElementById("polaroidCaption");
    const dialogBubbles = document.getElementById("dialogBubbles");
    
    const diaryDate = document.getElementById("diaryDate");
    const diaryContent = document.getElementById("diaryContent");
    const scriptLines = document.getElementById("scriptLines");
    
    const lblCurrentPage = document.getElementById("lblCurrentPage");
    const pageSlider = document.getElementById("pageSlider");
    
    const btnPrevPage = document.getElementById("btnPrevPage");
    const btnNextPage = document.getElementById("btnNextPage");
    const btnSlideshow = document.getElementById("btnSlideshow");
    
    const storyboardCards = document.querySelectorAll(".storyboard-card");
    const timelineTicks = document.querySelectorAll(".timeline-ticks span");
    
    const giftOverlay = document.getElementById("giftOverlay");
    const giftBow = document.getElementById("giftBow");
    
    // Mobile Drawer selectors
    const btnToggleStoryboard = document.getElementById("btnToggleStoryboard");
    const btnToggleDirector = document.getElementById("btnToggleDirector");
    const drawerBackdrop = document.getElementById("drawerBackdrop");
    
    const volMusic = document.getElementById("volMusic");
    const volPageFlip = document.getElementById("volPageFlip");
    const volSfx = document.getElementById("volSfx");
    
    const chkVintageFilter = document.getElementById("chkVintageFilter");
    const chkShowDiary = document.getElementById("chkShowDiary");
    const rightPage = document.getElementById("rightPage");
    const slideshowSpeed = document.getElementById("slideshowSpeed");
    
    // 5. Album Turning / Rendering Logic
    function renderPage(pageIdx) {
        const slide = slides[pageIdx];
        if (!slide) return;
        
        // Add turning animation
        const leftP = document.getElementById("leftPage");
        const rightP = document.getElementById("rightPage");
        
        leftP.classList.add("turning");
        rightP.classList.add("turning");
        
        // Trigger page flip sound
        if (audioEnabled) {
            audio.playSfx('pageflip');
            // Play slide specific SFX after a short delay (during flip transition)
            setTimeout(() => {
                if (slide.sfx) {
                    audio.playSfx(slide.sfx);
                }
            }, 250);
        }
        
        setTimeout(() => {
            // Update Polaroid Page
            polaroidImage.style.backgroundImage = `url('${slide.image}')`;
            polaroidCaption.innerText = slide.caption;
            
            // Build Speech Bubbles
            dialogBubbles.innerHTML = '';
            slide.bubbles.forEach(bubble => {
                const bubbleEl = document.createElement("div");
                bubbleEl.className = `speech-bubble ${bubble.type} ${bubble.class}`;
                bubbleEl.style.left = `${bubble.x}%`;
                bubbleEl.style.top = `${bubble.y}%`;
                
                bubbleEl.innerHTML = `
                    <div class="bubble-speaker ${bubble.class}">${bubble.speaker}</div>
                    <div>${bubble.text}</div>
                `;
                dialogBubbles.appendChild(bubbleEl);
            });
            
            // Update Diary Page
            diaryDate.innerText = slide.date;
            diaryContent.innerText = slide.diary;
            
            // Build Script Box lines
            scriptLines.innerHTML = '';
            if (slide.dialogues.length === 0) {
                scriptLines.innerHTML = '<div class="script-line" style="font-style:italic; border-left:3px solid #ccc">Діалогів немає. Читайте записки у щоденнику.</div>';
            } else {
                slide.dialogues.forEach(line => {
                    const lineEl = document.createElement("div");
                    lineEl.className = `script-line ${line.class}`;
                    lineEl.innerHTML = `<strong>${line.speaker}:</strong> ${line.text}`;
                    scriptLines.appendChild(lineEl);
                });
            }
            
            // Update labels
            lblCurrentPage.innerText = pageIdx + 1;
            pageSlider.value = pageIdx;
            
            // Update Active Cards in Sidebar
            storyboardCards.forEach(card => {
                if (parseInt(card.getAttribute("data-page")) === pageIdx) {
                    card.classList.add("active");
                    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                } else {
                    card.classList.remove("active");
                }
            });
            
            leftP.classList.remove("turning");
            rightP.classList.remove("turning");
        }, 250);
    }
    
    function setPage(pageIdx) {
        if (pageIdx < 0 || pageIdx >= slides.length) return;
        currentPage = pageIdx;
        renderPage(currentPage);
        closeDrawers();
    }
    
    // Playback Controls
    function nextPage() {
        if (currentPage < slides.length - 1) {
            setPage(currentPage + 1);
        } else {
            // Loop back to start in autoplay, or stop
            if (isSlideshowPlaying) {
                setPage(0);
            }
        }
    }
    
    function prevPage() {
        if (currentPage > 0) {
            setPage(currentPage - 1);
        }
    }
    
    function toggleSlideshow() {
        if (isSlideshowPlaying) {
            clearInterval(slideshowInterval);
            isSlideshowPlaying = false;
            btnSlideshow.innerHTML = '<i class="fa-solid fa-play"></i>';
            btnSlideshow.classList.remove("active");
        } else {
            isSlideshowPlaying = true;
            btnSlideshow.innerHTML = '<i class="fa-solid fa-pause"></i>';
            btnSlideshow.classList.add("active");
            
            const speed = parseInt(slideshowSpeed.value);
            slideshowInterval = setInterval(() => {
                nextPage();
            }, speed);
        }
    }
    
    // 6. Bind Event Listeners
    btnPrevPage.addEventListener("click", () => {
        if (isSlideshowPlaying) toggleSlideshow();
        prevPage();
    });
    
    btnNextPage.addEventListener("click", () => {
        if (isSlideshowPlaying) toggleSlideshow();
        nextPage();
    });
    
    btnSlideshow.addEventListener("click", () => {
        toggleSlideshow();
    });
    
    pageSlider.addEventListener("input", (e) => {
        if (isSlideshowPlaying) toggleSlideshow();
        setPage(parseInt(e.target.value));
    });
    
    storyboardCards.forEach(card => {
        card.addEventListener("click", () => {
            if (isSlideshowPlaying) toggleSlideshow();
            setPage(parseInt(card.getAttribute("data-page")));
        });
    });
    
    // Bind timeline labels/ticks
    timelineTicks.forEach((tick, idx) => {
        tick.addEventListener("click", () => {
            if (isSlideshowPlaying) toggleSlideshow();
            setPage(idx);
        });
    });
    
    // Keyboard navigations
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") {
            if (isSlideshowPlaying) toggleSlideshow();
            nextPage();
        } else if (e.key === "ArrowLeft") {
            if (isSlideshowPlaying) toggleSlideshow();
            prevPage();
        }
    });
    
    // Gift box unwrapping interaction & Audio Context initialization
    giftOverlay.addEventListener("click", () => {
        if (giftOverlay.classList.contains("opening") || giftOverlay.classList.contains("open")) return;
        
        audioEnabled = true;
        audio.init();
        audio.start();
        
        // Trigger unwrapping sound
        audio.playSfx('unwrap');
        
        // Trigger untying visual animation
        giftOverlay.classList.add("opening");
        
        // Wait for ribbon animation to complete, then fade box and overlay
        setTimeout(() => {
            giftOverlay.classList.add("open");
            
            // Trigger initial book cover sound (bell/welcome sound)
            if (slides[0].sfx) {
                audio.playSfx(slides[0].sfx);
            }
        }, 1100);
    });
    
    // Mixer controls
    volMusic.addEventListener("input", (e) => {
        audio.setMusicVolume(parseInt(e.target.value) / 100);
    });
    volPageFlip.addEventListener("input", (e) => {
        // volume scale for page flips
        if (audioEnabled) {
            audio.setSfxVolume(parseInt(e.target.value) / 100);
        }
    });
    volSfx.addEventListener("input", (e) => {
        if (audioEnabled) {
            audio.setSfxVolume(parseInt(e.target.value) / 100);
        }
    });
    
    // Visual settings
    chkVintageFilter.addEventListener("change", (e) => {
        polaroidFrame.classList.toggle("vintage", e.target.checked);
    });
    
    chkShowDiary.addEventListener("change", (e) => {
        const albumBook = document.getElementById("albumBook");
        if (e.target.checked) {
            rightPage.style.display = "flex";
            albumBook.classList.add("diary-open");
            albumBook.classList.remove("diary-closed");
        } else {
            rightPage.style.display = "none";
            albumBook.classList.remove("diary-open");
            albumBook.classList.add("diary-closed");
        }
    });
    
    slideshowSpeed.addEventListener("change", () => {
        // Reset slideshow interval if playing
        if (isSlideshowPlaying) {
            toggleSlideshow();
            toggleSlideshow();
        }
    });
    
    // Helper to close all mobile drawers
    function closeDrawers() {
        document.body.classList.remove("storyboard-open", "director-open");
    }
    
    // Bind toggle buttons
    if (btnToggleStoryboard) {
        btnToggleStoryboard.addEventListener("click", () => {
            document.body.classList.toggle("storyboard-open");
            document.body.classList.remove("director-open");
        });
    }
    
    if (btnToggleDirector) {
        btnToggleDirector.addEventListener("click", () => {
            document.body.classList.toggle("director-open");
            document.body.classList.remove("storyboard-open");
        });
    }
    
    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", closeDrawers);
    }
    
    // Swipe Touch Gesture Listeners for mobile devices
    let touchStartX = 0;
    let touchStartY = 0;
    let touchEndX = 0;
    let touchEndY = 0;
    
    const albumBookEl = document.getElementById("albumBook");
    if (albumBookEl) {
        albumBookEl.addEventListener("touchstart", (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
        }, { passive: true });
        
        albumBookEl.addEventListener("touchend", (e) => {
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            handleSwipe();
        }, { passive: true });
    }
    
    function handleSwipe() {
        const diffX = touchEndX - touchStartX;
        const diffY = touchEndY - touchStartY;
        
        // Threshold of 60px, horizontal movement must be dominant
        if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY)) {
            if (isSlideshowPlaying) toggleSlideshow();
            
            if (diffX > 0) {
                // Swipe Right -> Previous Page
                prevPage();
            } else {
                // Swipe Left -> Next Page
                nextPage();
            }
        }
    }
    
    // Initial Render
    renderPage(0);
});
