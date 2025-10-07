const images = [
    { 
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Serene Mountain Lake', 
        category: 'nature',
        description: 'A breathtaking view of crystal clear mountain lake reflecting the sky',
        likes: 142,
        tags: ['mountain', 'lake', 'reflection', 'peaceful']
    },
    { 
        src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Mystic Forest Path', 
        category: 'nature',
        description: 'Sunlight filtering through ancient trees creating magical atmosphere',
        likes: 98,
        tags: ['forest', 'path', 'sunlight', 'trees']
    },
    { 
        src: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Golden Desert Dunes', 
        category: 'nature',
        description: 'Endless golden sand dunes under the warm desert sun',
        likes: 76,
        tags: ['desert', 'sand', 'dunes', 'golden']
    },
    { 
        src: 'https://images.unsplash.com/photo-1508921912186-1d1a45ebb3c1?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Modern Skyscraper', 
        category: 'city',
        description: 'Towering glass and steel reaching towards the clouds',
        likes: 203,
        tags: ['building', 'architecture', 'modern', 'glass']
    },
    { 
        src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Curious Cat', 
        category: 'animals',
        description: 'A beautiful cat with piercing eyes full of curiosity',
        likes: 156,
        tags: ['cat', 'eyes', 'pet', 'curious']
    },
    { 
        src: 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Happy Golden Retriever', 
        category: 'animals',
        description: 'A joyful golden retriever enjoying a sunny day outdoors',
        likes: 189,
        tags: ['dog', 'happy', 'golden', 'outdoor']
    },
    { 
        src: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Majestic Peacock', 
        category: 'animals',
        description: 'A stunning peacock displaying its magnificent colorful feathers',
        likes: 134,
        tags: ['bird', 'peacock', 'colorful', 'majestic']
    },
    { 
        src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Night City Lights', 
        category: 'city',
        description: 'Stunning city skyline illuminated against the night sky',
        likes: 267,
        tags: ['city', 'night', 'lights', 'skyline']
    },
    { 
        src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Enchanted Forest', 
        category: 'nature',
        description: 'Misty forest path leading into the unknown depths',
        likes: 112,
        tags: ['forest', 'mist', 'mysterious', 'path']
    },
    { 
        src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80', 
        caption: 'Urban Architecture', 
        category: 'city',
        description: 'Modern urban architecture showcasing contemporary design',
        likes: 87,
        tags: ['architecture', 'urban', 'modern', 'design']
    }
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const filterBtns = document.querySelectorAll('.filter-btn');
const effectBtns = document.querySelectorAll('.effect-btn');
const gridViewBtn = document.getElementById('gridView');
const masonryViewBtn = document.getElementById('masonryView');

let currentIndex = 0;
let filteredImages = images.slice();
let currentEffect = 'none';
let layoutMode = 'grid';

function renderGallery(imgs) {
    gallery.innerHTML = '';
    if (!imgs || imgs.length === 0) {
        gallery.innerHTML = '<div class="empty" style="text-align: center; color: var(--text-secondary); padding: 3rem;">No images in this category</div>';
        return;
    }

    imgs.forEach((img, idx) => {
        const item = document.createElement('div');
        item.className = 'gallery-item loading';
        item.setAttribute('data-index', idx);
        item.setAttribute('data-category', img.category);
        
        const likedImages = JSON.parse(localStorage.getItem('likedImages') || '[]');
        const isLiked = likedImages.includes(img.src);
        const currentLikes = img.likes + (isLiked ? 1 : 0);
        
        item.innerHTML = `
            <img loading="lazy" src="${img.src}" alt="${img.caption}" onload="this.parentElement.classList.remove('loading')">
            <div class="caption">
                <div class="meta-row">
                    <div>
                        <div class="title">${img.caption}</div>
                        <div class="category-tag">${img.category}</div>
                    </div>
                    <button class="like-btn ${isLiked ? 'liked' : ''}" data-liked="${isLiked}">
                        ❤
                    </button>
                </div>
                <div class="image-details" style="margin-top: 0.75rem; font-size: 0.85rem; opacity: 0.9;">
                    <div> ${currentLikes} likes</div>
                </div>
            </div>
        `;

        item.addEventListener('click', (e) => {
            if (e.target.closest('.like-btn')) return;
            
            createRipple(e, item);
            
            setTimeout(() => openLightbox(idx), 100);
        });

        const likeBtn = item.querySelector('.like-btn');
        likeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const btn = e.currentTarget;
            const wasLiked = btn.classList.contains('liked');
            const liked = btn.classList.toggle('liked');
            btn.setAttribute('data-liked', liked);
            
            const likesDisplay = item.querySelector('.image-details div');
            const newCount = liked ? currentLikes + 1 : currentLikes - 1;
            likesDisplay.textContent = `💙 ${newCount} likes`;
            
            let likedImages = JSON.parse(localStorage.getItem('likedImages') || '[]');
            if (liked && !likedImages.includes(img.src)) {
                likedImages.push(img.src);
            } else if (!liked) {
                likedImages = likedImages.filter(src => src !== img.src);
            }
            localStorage.setItem('likedImages', JSON.stringify(likedImages));
            
            if (liked) {
                btn.style.animation = 'heartBeat 0.6s ease';
                setTimeout(() => btn.style.animation = '', 600);
            }
        });

        const imgelem = item.querySelector('img');
        applyEffectToImage(imgelem, currentEffect);

        item.style.opacity = '0';
        item.style.transform = 'translateY(30px) scale(0.9)';
        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
        
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
        }, idx * 60 + 100);

        gallery.appendChild(item);
    });
}

function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: radial-gradient(circle, rgba(59, 130, 246, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
        z-index: 10;
    `;
    
    element.style.position = 'relative';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

function applyEffectToImage(img, effect) {
    img.style.filter = '';
    if (effect === 'vibrant') img.style.filter = 'saturate(1.3) contrast(1.1) brightness(1.05)';
    if (effect === 'mono') img.style.filter = 'grayscale(1) contrast(1.1) brightness(0.9)';
    if (effect === 'warm') img.style.filter = 'sepia(0.2) saturate(1.2) contrast(1.05)';
}

function openLightbox(idx) {
    if (!filteredImages || filteredImages.length === 0) return;
    currentIndex = idx;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function updateLightbox() {
    const img = filteredImages[currentIndex];
    if (!img) return;
    
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.9)';
    
    setTimeout(() => {
        lightboxImg.src = img.src;
        lightboxImg.style.opacity = '1';
        lightboxImg.style.transform = 'scale(1)';
        
        const likedImages = JSON.parse(localStorage.getItem('likedImages') || '[]');
        const isLiked = likedImages.includes(img.src);
        const currentLikes = img.likes + (isLiked ? 1 : 0);
        
        lightboxCaption.innerHTML = `
            <div style="margin-bottom: 0.5rem;">
                <h3 style="margin: 0; font-size: 1.4rem; font-weight: 600;">${img.caption}</h3>
                <p style="margin: 0.5rem 0; color: var(--text-secondary); font-size: 1rem;">${img.description}</p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; color: var(--text-secondary);">
                <div>
                    <span> ${currentLikes} likes</span>
                    <span style="margin-left: 1rem;">${currentIndex + 1} / ${filteredImages.length}</span>
                </div>
                <div style="display: flex; gap: 0.5rem;">
                    ${img.tags.map(tag => `<span style="background: var(--gradient-accent); color: white; padding: 0.2rem 0.5rem; border-radius: 10px; font-size: 0.8rem;">#${tag}</span>`).join('')}
                </div>
            </div>
        `;
    }, 100);
}

function showPrev() {
    if (!filteredImages || filteredImages.length === 0) return;
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
}

function showNext() {
    if (!filteredImages || filteredImages.length === 0) return;
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
}

if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
if (lightbox) lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
if (prevBtn) prevBtn.addEventListener('click', showPrev);
if (nextBtn) nextBtn.addEventListener('click', showNext);
document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'Escape') closeLightbox();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        if (filter === 'all') {
            filteredImages = images.slice();
        } else {
            filteredImages = images.filter(img => img.category === filter);
        }
        currentIndex = 0;
        renderGallery(filteredImages);
    });
});

if (effectBtns && effectBtns.length) {
    effectBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            effectBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentEffect = btn.getAttribute('data-effect');
            applyEffect(currentEffect);
        });
    });
}

function applyEffect(effect) {
    const imgs = document.querySelectorAll('.gallery-item img');
    imgs.forEach((img, index) => {
        setTimeout(() => {
            applyEffectToImage(img, effect);
        }, index * 50);
    });
}

if (gridViewBtn && masonryViewBtn) {
    gridViewBtn.addEventListener('click', () => { layoutMode = 'grid'; gridViewBtn.classList.add('active'); masonryViewBtn.classList.remove('active'); gallery.classList.remove('masonry'); });
    masonryViewBtn.addEventListener('click', () => { layoutMode = 'masonry'; masonryViewBtn.classList.add('active'); gridViewBtn.classList.remove('active'); gallery.classList.add('masonry'); });
}

document.addEventListener('DOMContentLoaded', () => {
    document.documentElement.style.scrollBehavior = 'smooth';
    
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.6s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    renderGallery(filteredImages);
    applyEffect(currentEffect);
    
    const infoTooltip = document.createElement('div');
    infoTooltip.innerHTML = `
        <div style="position: fixed; bottom: 20px; right: 20px; background: var(--card-bg); padding: 1rem; border-radius: 12px; box-shadow: 0 4px 20px var(--shadow-medium); font-size: 0.85rem; color: var(--text-secondary); max-width: 200px; z-index: 100; opacity: 0; transform: translateY(20px); transition: all 0.3s ease;" id="keyboard-info">
            <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--text-primary);">Keyboard Shortcuts:</div>
            <div>← → Navigate</div>
            <div>ESC Close</div>
            <div>Space Like image</div>
        </div>
    `;
    document.body.appendChild(infoTooltip);
    
    if (!localStorage.getItem('keyboardInfoShown')) {
        setTimeout(() => {
            const info = document.getElementById('keyboard-info');
            info.style.opacity = '1';
            info.style.transform = 'translateY(0)';
            
            setTimeout(() => {
                info.style.opacity = '0';
                info.style.transform = 'translateY(20px)';
            }, 4000);
            
            localStorage.setItem('keyboardInfoShown', 'true');
        }, 2000);
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) {
        if (e.key === 'ArrowRight') {
            const nextFilter = document.querySelector('.filter-btn.active').nextElementSibling;
            if (nextFilter) nextFilter.click();
        }
        if (e.key === 'ArrowLeft') {
            const prevFilter = document.querySelector('.filter-btn.active').previousElementSibling;
            if (prevFilter) prevFilter.click();
        }
        return;
    }
    
    if (e.key === 'ArrowLeft') showPrev();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'Escape') closeLightbox();
    if (e.key === ' ') {
        e.preventDefault();
        const currentImg = filteredImages[currentIndex];
        let likedImages = JSON.parse(localStorage.getItem('likedImages') || '[]');
        const isLiked = likedImages.includes(currentImg.src);
        
        if (!isLiked) {
            likedImages.push(currentImg.src);
        } else {
            likedImages = likedImages.filter(src => src !== currentImg.src);
        }
        localStorage.setItem('likedImages', JSON.stringify(likedImages));
        updateLightbox();
    }
});

const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 80px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    border: none;
    background: var(--gradient-primary);
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    box-shadow: 0 4px 15px var(--shadow-medium);
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s ease;
    z-index: 100;
`;

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.transform = 'translateY(0)';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.transform = 'translateY(20px)';
    }
});
