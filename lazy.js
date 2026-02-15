let totalImages = 0;
let loadedImages = 0;

const logReport = () => {
    console.log('------------------------------');
    console.log(`🟢 Total Images ${totalImages}`);
    console.log(`🔴 unloaded images ${totalImages-loadedImages}`);
    console.log('------------------------------');
}

const observer = new IntersectionObserver((entries)=> {
    const onViewport = entries.filter(x => x.isIntersecting);
    onViewport.forEach(loadImageSource);
    logReport();
},{
    threshold:0.5,
    rootMargin:"0px"
});

/**
 * 
 * @param {IntersectionObserverEntry} entry 
 */
const loadImageSource = (entry) => {
    /**
     * @type {HTMLImageElement}
     */
    const node = entry.target;
    node.src = node.dataset.src;
    node.classList.remove('notLoaded');
    loadedImages++;
    observer.unobserve(node);
}

/**
 * 
 * @param {HTMLImageElement} image 
 */
const registerImage = (image) => {
    observer.observe(image);
    totalImages++;
};

export {
    registerImage,
}
