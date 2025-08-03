window.addEventListener('scroll',()=>{
    const nav=document.getElementById('nav');
    if(window.scrollY>50){
        nav.classList.add('scroll');
    }
    else{
        nav.classList.remove('scroll');
    }
});