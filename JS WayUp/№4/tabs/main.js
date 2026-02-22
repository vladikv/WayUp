const tabs = document.getElementById('tabs');
const content = document.querySelectorAll('.content');
const tabsdop = document.getElementById('tabsdop');
const contentdop = document.querySelectorAll('.contentdop');

const changeClass = el =>{
    for(let i = 0; i<tabs.children.length; i++){
        tabs.children[i].classList.remove('active');
    }
    el.classList.add('active');
}

tabs.addEventListener('click', e =>{
    const currTab = e.target.dataset.btn;
    changeClass(e.target);
    for(let i = 0; i<content.length; i++){
        content[i].classList.remove('active');
        if(content[i].dataset.content === currTab){
            content[i].classList.add('active');
        }
        
    }
})

const changeClassDop = el =>{
    for(let i = 0; i<tabsdop.children.length; i++){
        tabsdop.children[i].classList.remove('active');
    }
    el.classList.add('active');
}

tabsdop.addEventListener('click', e =>{
    const currTab = e.target.dataset.btndop;
    changeClassDop(e.target);
    for(let i = 0; i<contentdop.length; i++){
        contentdop[i].classList.remove('active');
        if(contentdop[i].dataset.contentdop === currTab){
            contentdop[i].classList.add('active');
        }
        
    }
})

