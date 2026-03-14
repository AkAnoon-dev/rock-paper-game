     let result = '';
          const  scoreBoard ={
              Wins : 0,
              Losses : 0,
              Tie : 0,
              }

       updateScoreElement();
     
       
        let isPlaying =false;
        let intervalId;

        function autoplaygame(){
          if (!isPlaying){
            intervalId = setInterval(function (){
             const playerMove = computer();
             playgame(playerMove);
                       score();      
    updateScoreElement();
            },2000);
            isPlaying = true;
          }

           else {
            clearInterval(intervalId)
            isPlaying =false;
           }
    
          
        } 


      function playgame(playerMove){
          const computerMove = computer();
       

        if (playerMove === 'scissor'){

           if (computerMove === 'rock') {
          result = 'You Lost!';
        } else if (computerMove === 'scissor') {
          result = 'Tie.';
        } else if (computerMove === 'paper') {
          result = 'You Win!';
        } 
        } 
        else if(playerMove === 'paper'){ 
           if (computerMove === 'rock') {
          result = 'You Win!';
        } else if (computerMove === 'scissor') {
          result = 'You Lost!';
        } else if (computerMove === 'paper') {
          result = 'Tie.';
        }
        }
        else if (playerMove === 'rock'){
               if (computerMove === 'rock') {
          result = 'Tie.';
        } else if (computerMove === 'scissor') {
          result = 'You Win!';
        } else if (computerMove === 'paper') {
          result = 'You Lost!';
        }

          score();
        }


        document.querySelector('.js-moves').innerHTML=`
         You : <img src="./images/${playerMove}-emoji.png" alt="result-emojie" class="image-emojie">
      computer : <img src="./images/${computerMove}-emoji.png" alt="result-emojie" class="image-emojie">`;



        return result;
      }

     
            function computer(){
               const randomNumber = Math.random();
                let computerMove = '';
        
        if (randomNumber >= 0 && randomNumber < 1 / 3) {
          computerMove = 'rock';
        } else if (randomNumber >= 1 / 3 && randomNumber < 2 / 3) {
          computerMove = 'scissor';
        } else if (randomNumber >= 2 / 3 && randomNumber < 1) {
          computerMove = 'paper';
        }
              
            return computerMove;
            }

           function updateScoreElement(){
             document.querySelector('.js-result').innerHTML=`${result}`;
             document.querySelector('.js-scoreDisplay').innerHTML=`Wins: ${scoreBoard.Wins} , Losses: ${scoreBoard.Losses} , Tie: ${scoreBoard.Tie}`;
             
            
             

           }
             
           function score(){
          
            if (result === 'You Win!'){
                scoreBoard.Wins++;
            }
                else if(result === 'You Lost!'){
                   scoreBoard.Losses++;
                }
                else{
                    scoreBoard.Tie++;
                }
                updateScoreElement();
            return scoreBoard;
           }
    

            