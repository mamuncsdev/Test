
// Option 2 to handle event

function makeYellow(){
            document.body.style.backgroundColor= 'yellow';
        }


// onclick er mddhe amra likhe dite pari makeYellow etake se call kore debe()

// amra jodi console e makeYellow() direct likhe o dei tahle o bg color yellow hobe, mane oi function kaj korbe, kaj korar karon amra console e function take call korechi ejnne


function makeRed(){
            document.body.style.backgroundColor= 'red';
        }


// Option 3 : get element by ID and then set onclick
// arekta way html er mddhe je onclick lekha hoy setake ekta variable er satheo lekha jay evabe:    

const btnMakeBlue = document.getElementById('btn-make-blue');
        // console.log(btnMakeBlue)

        btnMakeBlue.onclick = function makeBlue(){
            document.body.style.backgroundColor= 'blue';
        }

// option 4 : slight different version
const btnMakePurple = document.getElementById('btn-make-purple');
        // console.log(btnMakePurple)

        btnMakePurple.onclick = makePurple; 
        // ekhane onlcik er por = diye "function" na likhe direct function name tai likhe dite pari...
        // ekhane jodi makepurple er pore first braket thakto tahle button click kora sarai oi function call hoye jeto

       function makePurple(){
            document.body.style.backgroundColor= 'purple'
        } 


        // js e  event handle korar 3ta upai ase: 
        // inline HTML Element (Html er mddhe sorasori event bosano)
        // javascript Event Property(js code er mddhe sorasori event define kora)

        // addEventListner()(Best Practise)
