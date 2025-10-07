// ekhane amader kaj thakbe je amra ekta comment likhbo, seta comment button e click korle upore paragraph er moto show korbe, etai

// step 1. set an event handler to the button
        // document.getElementById('btn-post-comment').addEventListener('click', function(){
            // console.log('Post btn clicked')

        // step 2. get the text written in the comment text area
        // const commentTextBox = document.getElementById('comment-text-box');
        // ekhane amra text area er id commentTextBox eta select kore nilam document.getElementById('comment-text-box') diye then console.log(commentTextBox); diye check korbo je textarea ta select hoise kina.

        // console.log(commentTextBox);
        
        // const newComment = commentTextBox.value;
        // console.log(newComment)
        // ekhane innerText na, karon inner textbox hocche static text, ja pragraph er mddhe, h1 er mddhe,list item er mddhe,erokom span er mddhe - egular mddhe thake.

        // ar jegula te amra asole type korbo, user input dibe, sei user gula thake value er mddhe.eta aste dhire korte korte clear hoye jabe. ba chatgpt te giye ask korle pawa jabe je kokhn ami innterText use korbo ar kokhn ami .value use korbo ...

        //  step-3. Step 3 hocche ei je text box e amra lekha ta likhsi seta amra kothay boshabo, kon jaygatay boshabo. tar mane hocche Get the parent node where to publish comment,


        // comment ta publish krte hole oder parent er kase jete hobe.
        // const commentContainer = document.getElementById('comment-container');
        // console.log(commentContainer);
        // junior thaka obsthay amra prochur console.log korbo, mistake gula dhorar jonne.

        // Step-4: create a comment paragraph p and set the innerText
        // const commentElement= document.createElement('p');
        //ebr ami comment name e ekta class er name ta er mddhe add kore dicchi
        // commentElement.classList.add('comment');
        
        // commentElement.innerText=newComment;
        //ekhane amra je textarea er mddhe paragraph ba text likhsi seta ekta new paragraph element create kore oi paragraph element er mddhe thaka text ke replace kore deya hocche new comment ke rakhar maddhome

        //step-5: append the new p tag to the parent node.ekhane parent node holo parent-container
        // mane notun p tag take parent node orthat section er mddhe je div tag ase otar sathe append kore deya hocche.div er id take commentContainer er mddhe rakha hoiclo.otar sathei appendchild kora hoise.
        // so otar sathe append kre dilam 
        // commentContainer.appendChild(commentElement);


        // step 6 Clean the text area 
        // commentTextBox.value= '';
        // mane amra jodi ekta comment post korar por sathe sathe oi comment box khali kore felte chai tahle amader commentTextBox.value kore felte hobe empty string, ekhane amra .innerText dilam na inner textbox hocche static text, ja pragraph er mddhe, h1 er mddhe,list item er mddhe,erokom span er mddhe - egular mddhe thake.

        // ar jegula te amra asole type korbo, user input dibe, sei user gula thake value er mddhe.eta aste dhire korte korte clear hoye jabe. ba chatgpt te giye ask korle pawa jabe je kokhn ami innterText use korbo ar kokhn ami .value use korbo ...
        

        //  })