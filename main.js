import {registerImage} from './lazy.js';

const button = document.querySelector('#random');
const imagesContainer = document.querySelector('#images');
const buttonClean = document.querySelector('#clean');

const createImageNode = () => {
    const div = document.createElement('div');
    const img = document.createElement('img');
    
    img.dataset.src = `https://randomfox.ca/images/${parseInt(Math.random()*(112-1)+1)}.jpg`;
    img.width = 320;
    img.height = 160;
    img.classList.add('notLoaded');

    div.append(img);
    imagesContainer.append(div);

    // register at intersection observer
    registerImage(img);

}

button.addEventListener('click',createImageNode);
buttonClean.addEventListener('click',() => {
    imagesContainer.textContent = '';
});