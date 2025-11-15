
var userClickedPattern = [];

var gamePattern = [];

var buttonColours = ["red", "green", "blue","yellow"];
// this the the level wher the game starts
var level = 0;
// by this variable we keep track if the game has started or not
var started = false;

$(document).on("keypress", function() {
  if (!started) {
    $("#level-title").text("level " + level);
    nextSequence();
    started = true;

  }
});




// creating function to generate a random colour
function nextSequence() {
  userClickedPattern = [];
  //this is to  level up everytime the nextSequenceis called
  level++;
  // this is to update the h1
    $("#level-title").text("level " + level);


    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour = buttonColours[randomNumber];
      gamePattern.push(randomChosenColour);

      // new part
      $("#"+ randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100);

    // calling the function within a function to paly sounds
      playSound(randomChosenColour);




}

//creating a function to play sounds
function playSound(name) {
  var audio = new Audio("sounds/" + name + ".mp3");
  audio.play();

};


//creating a jquarry to detect the button gotclicked and store the clicked item
$(".btn").on("click", function(){
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);
  // calling the playsound function to play the sound which the button was clicked
  playSound(userChosenColour);
  // calling the animatePress function to animate the button pressed
  animatePress(userChosenColour);
// calling thr checkAnswer function and giving the variable to check the last button pressed by me with the userClickedPattern array
  checkAnswer(userClickedPattern.length - 1);
});

// creating a function to animate
function animatePress(currentColour){
  $("." + currentColour).addClass("pressed");
  setTimeout(function(){
    $("." + currentColour).removeClass("pressed");
  }, 100);
};



function checkAnswer(currentLevel) {
  // checking if my pattern amd gamePattern is equal
  if (userClickedPattern[currentLevel] === gamePattern[currentLevel]) {
    console.log("success");
    console.log(userClickedPattern);
    console.log(gamePattern);

    // checking if the length of my pattern and gamePattern is equal or not
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(function(){
        nextSequence();
      }, 1000);
    }
  }
  // if the upper two statement is not true then the else tatement runs
  else {
    playSound("wrong");
    $("body").addClass("game-over");
    $("#level-title").text("Game-over, Press any key to restart.");

    setTimeout(function(){
      $("body").removeClass("game-over");
    }, 300);

    // callinh the function to restart
    startOver();
  }
};

// creating a function to restart the game
function startOver(){
  // resetting my level gamePattern to nill
  level = 0;
  gamePattern = [];
  started = false;
}
