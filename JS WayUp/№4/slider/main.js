const slides = document.querySelectorAll('.slide'),
      dots = document.querySelectorAll('.dot')
      prev = document.getElementById('btn-prev'),
      next = document.getElementById('btn-next');

let index = 0;

const activeSlide = n =>{
    for(slide of slides){
        slide.classList.remove('active');
    }
    slides[n].classList.add('active');
}

const prepareCurrSlide = ind =>{
    activeSlide(index);
    activeDot(index);
}
const activeDot = n =>{
    for(dot of dots){
        dot.classList.remove('active');
    }
    dots[n].classList.add('active');
}

const nextSlide = () =>{
    if(index == slides.length - 1){
        index = 0;
        prepareCurrSlide(index);
    }
    else{
        index++;
        prepareCurrSlide(index);
    }
}

const prevSlide = () =>{
    if(index == 0){
        index = slides.length - 1;
        prepareCurrSlide(index);
    }
    else{
        index--;
        prepareCurrSlide(index);
    }
}

dots.forEach((item, indexDot)=>{
    item.addEventListener('click', () =>{
        index = indexDot;
        prepareCurrSlide(index);
    })
})
next.addEventListener('click', nextSlide);
prev.addEventListener('click', prevSlide);

setInterval(nextSlide, 2000);