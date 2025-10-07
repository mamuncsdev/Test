// console.log("Handler file added")

 document.getElementById('btn-update-title')
        .addEventListener('click',function(){
            //   console.log('button clicked')
            const pageTitleElement = document.getElementById('page-title')
            // console.log(pageTitleElement)
            pageTitleElement.innerText= 'Updated Page Title text'
        })

        // button e click krle upore title change krte hle first e oi title er id dekhte hbe, then otake getElementById diye select kore ekta variable pageTitleElement er mddhe rakhlam, then pageTitleElement.innerText= 'Updated Page Title'

        // then console.log(pageTitleElement) diye dekhlm ota select hyse kina,  
        // function er name na thakle setake callback function bole.
        

        document.getElementById('btn-login')
       .addEventListener('click', function(){
        const userInfoElement = document.getElementById('user-info');
        userInfoElement.innerText='User Logged In Successfully'
       })

    //  ekhane arekta example amra dekhi default vabe jekhane lekha clo No User , amra otake chnage kore bolbo je user logged in successfully. ejnne amader first e btn er id ke select korte hobe, getElementById diye, then ersathe addEventListner diye or mddhe click , ar tar sathe ekta callback function diye oi function er mddhe  userInfoElement name e ekta ekta constant variable niye tar mddhe oi paragraph jetake change korte hobe button click diye otar id user-info ke getElementById diye select korte hobe.then next e oi constant variable userInfoElement er sathe innerText hisebe "User Logged In Successfully" ke add kore dite hobe. tahle erpor jkhn oi login button e click kora hobe, upore p er mddhe thaka paragraph No user ta change hoye User Logged in Successfully show korbe..


    // text box e kisu likhe then update bttn e click krle upore text ba paragraph seta diye replace hye jabe eta korte chaile: 

    //1. first  e button nite hbe ekta tar id dite hobe i.e. 'btn-update'. then oi button id ke select kore ante hbe getElementById('btn-update') evabe, then otar pore .addEventListener add kore or mddhe 2ta value rakhte hbe, ekta hocche ki click/pres krbo seta arekta hlo function, normally ekhane callback ba nameless function use kora hoy.then oi function er vetore console.log('update bttn clicked') diye check kore nebo je btn tay click krle kaj krse kina.

    // 2. second e e input field theke text gulake neyar jonne input field er ekta id nebo, then oi input field id ke select kore ante hbe getElementById('input-name') evabe, then egulake ke const nameInput name e ekta global varibale nameInput er mddhe rakhbo, ebar console.log(nameInput) diye check krbo je input text box e kno name diye update btn e click dile seta asole kaj korse kina. ete --->> <input id='input-name' placeholder="Your Name" type="text"> <<--- emn ekta output dekhabe.jar mane input box kaj krse, update btn click dile.
    // ebar input box e lekha value gula console e show kore kina dekhbo.tar jnne ekta global variable nebo name nam e. er mddhe upore arek global variable nameInput(jar mddhe text box e lekha value gula ase) ogulake access korte --> const name = nameInput.value; <--- evabe logic debo. next e check krbo textbox er value gula asolei read hocche kina browser console e. tar jonne console.log('name', name) eta debo.
    // dekha jabe browser console e text box er lekha gula dekhacche.

    // 3. ebar final kaj, name set kora, erjnne eder sobar upore, je message ta ache ota change korte otar id name debo name. then oi name ke document.getElementById('name') diye select kore then etake ekta global variable nameP er mddhe rekhe dilam.next e oi variable er mddhe innerText er moddhe name variable ke rekhe dilei kaj sesh. ekhn text box e jekono name likhe update button e click dile dile seta uporer paragraph ke replace kore dekhabe.  


    //1.  event listner set krte hbe:
    // document.getElementById('btn-update')
    // .addEventListener('click', function(){
    //     console.log('update bttn clicked')

    //     //2. Get the text from input field
    //     const nameInput= document.getElementById('input-name')
    //     console.log(nameInput);
    //     const name=nameInput.value;
    //     console.log('name', name)
        // name er age const dile seta global variable hoye jabe
        // ekhane name hocche name je Input ase tar mddhe thaka value ta
        
        // set the name:
    //     const nameP=document.getElementById('name');
    //     nameP.innerText = name; 


    // })



    