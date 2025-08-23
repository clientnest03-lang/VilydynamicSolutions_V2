const navbar = document.querySelector('.hamburger');
const navigation = document.querySelector('.navigation');
const exit = document.querySelector('.exit');
const exit_button = document.querySelector('.exit-button');

exit_button.addEventListener('click', function(){
    navigation.classList.remove('navanimation');
    navigation.classList.add('navanimationRevesered');
});

navbar.addEventListener("click", ()=>{
    navigation.classList.remove('navanimationRevesered');
    navigation.classList.add('navanimation'); 
});
navigation.querySelectorAll('a').forEach((e)=>{
    e.addEventListener('click', ()=>{
        navigation.classList.remove('navanimation');
        navigation.classList.add('navanimationRevesered');
    });
});


