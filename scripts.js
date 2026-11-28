
        const navLinks = document.querySelectorAll('.nav a');

        navLinks.forEach(link => {
            link.addEventListener('click', function(){
                navLinks.forEach(el =>{
                    el.classList.remove('active');
                })
                
                this.classList.add('active');
            });
        });


        function darkMode() {
            document.body.classList.toggle("dark-mode");
        }
       
const quote = [
    "Hinter dem Geld verbirgt sich eine ganze Welt voller Leidenschaften; es liegt in der menschlichen Psyche.",
    "Die Menschheit steht vor der Herausforderung, eine neue Ethik zu entwickeln, die das Leben auf der Erde respektiert.",
    "Die Zukunft ist offen, und es liegt an uns, sie mit Weisheit und Mut zu gestalten.",
    "Die Komplexität der Welt erfordert ein Denken, das Verbindungen herstellt und Widersprüche aushält."
];

setInterval(() => {
    const randomIndex = Math.floor(Math.random() * quote.length);
    document.getElementById('quote').textContent = quote[randomIndex];

}, 4000);
