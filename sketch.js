let mySong;

function preload() {
 mySong = loadSound('assets/fairy.mp3');
}

let locale, displayedText, p, hasKey, hasCrest, input;
function setup() {
  mySong.play();
  // Put things you want to run once in here. 
createCanvas(windowWidth, windowHeight,);
 
  locale=0
  hasKey = 0
  hasCrest = 0
  displayedText= 'You arrive at the Library building of Fortuna Bluffs University. You were called here because you are an expert in occult arts and literature, and your expertise is needed. Recently a forgotten wing of the library was discovered, full of ancient books and relics. You were asked to investigate it and catalog your finds. After asking at the front desk, you are guided to the library. Right away you can tell there’s a change in the air. The area is empty of visitors, and an area near the stairs has been taped off. From what you can see, a large cart full of books has crashed into one of the wall shelves, smashing a hole in the wall. Coming closer, you can see another room through the hole. Clearly this is the hidden room you were called here to examine. Press (W) to enter.'
  p=createP(displayedText)
  p.position(5, 0);
}

function draw() {
 background( 235,213,179)
  // Put things you want to over and over here. 
console.log(locale)
p.html(displayedText)
  
}
function keyPressed() {
  console.log("test")
    if (locale == 0) {
      if (key == 'w') {
      displayedText='You step through the hole in the shelves into the hidden room. A dome of tinted glass above illuminates the room, the walls lined with ancient books. As you enter you can see a small stairway leading to a promenade on the upper level, and a small area to your right that appears to hold several display cases. Ahead, seems to be a wall covered in strange paintings. Press (A) to head upstairs, (W) to move to the paintings, or (D) to examine the display cases.'
      locale = 1;
      }
    }
  if (locale == 1){
      if (key == 'a'){
        displayedText='You move up the small stairway to the upper promenade. You can see the rest of the room quite clearly from here. The shelves along the wall are full of books on more than a few different topics, and seem in relatively good condition. You could look through them to get a better idea of what they are about. Press (E) to examine the books, or (D) to move back down to the main floor.'
        locale = 2;
      }

      if (key =='d'){
        displayedText="You step into a small side hall with several dusty display cases set against the walls. You can make out a variety of ancient looking relics within them, mainly various carvings and stoneworks. Inside one you spot some sort of crest, which looks oddly out of place compared to the other items. The display case it is in is locked, and breaking the glass isn't really an option"
        locale = 3;
      }

      if (key == 'w') {
        displayedText='You approach the wall of paintings, each vastly different from each other. They all vary in size, shape, subject matter, and even style, including a few that feel more recent than they should be. However your attention is on the one front and center, A large square oil painting depicting a well dressed, imp-like creature sitting on a low hanging tree branch. Examining the frame of it, you see it’s not only set into the wall itself, but that there is a socket of some kind at the bottom, to place something apparently. Press (E) to examine the painting further, or (S) to move back. '
        locale = 4;
      }
      

    }
    //upper floor
  if (locale == 2){
      if (key == 'e' && hasKey == 0){
        hasKey = 1
        displayedText='As you skim the books to see what subjects they cover, something falls to the floor when you open one. You pick up a small metal key of sorts. Press (E) to continue looking, or (D) to return to the main floor.'
      }
      if (key == 'e' && hasKey == 1){
        displayedText= 'You glance over the rest of the books. No other secrets seem to be hiding in them, though you are still looking forward to examining them properly later. Press (D) to return to main floor.'
      }
      if (key == 'd'){
        displayedText= 'You walk back downstairs. You are back in the center of the room. Press (A) to head back upstairs, (W) to move to the paintings, or (D) to examine the display cases. '
        locale = 1
      }
    }
    //display cases
  if (locale == 3){
      if(key == 'e' && hasKey == 0){
        displayedText= 'You try to pull the case open, thinking perhaps the lock could be old enough to break with enough pressure, but no luck. You’ll need to unlock it. Press (A) to go back to the center floor.'
      }
      if(key == 'e' && hasKey == 1){
        hasCrest = 1
        displayedText= 'You take the key you found upstairs, and slide it into the lock. It turns with an audible click. You gently open the case, and retrieve the crest inside. Having it in your hand now it looks like it is meant to fit into a matching slot somewhere. Press (E) to continue examining the cases, or (A) to go back to the center floor.'
      }
      if(key =='e'&& hasCrest ==1){
        displayedText='nothing in any of the other cases jumps out at you as particularly out of place with each other. Press (A) to move back to the main floor.'
      }
      if(key =='a'){
        locale = 1
        displayedText= 'You move back to the center of the room. From here you can move Upstairs (A), back to the display cases (d), or to the paintings.'
      }
    }
    //paintings
  if (locale == 4){
      if (key =='e' && hasCrest == 0) {
        displayedText='Examining the frame further, you can tell there’s some kind of mechanism hidden behind it. Looking at the painting itself once more, the subject seems to have shifted when your attention was elsewhere. The imp now lays along the branch reading a book, with one hand dangling and pointing to the slot. Its trying to tell you something it seems. Press (S) to return to the center of the room.'
      }
      if (key =='e' && hasCrest == 1){
        locale = 5
        displayedText='You take the crest and place it into the slot. It fits with a click, and you hear a mechanism begin to turn from within the walls. Looking up you see the well-dressed, painted imp is now bowing dramatically, before the whole painting is lifted upwards by hidden gears. In a hidden recess in the wall you find what appears to be a journal, and a heavily used one at that. Picking it up and opening it you find it contains research into several lost treasures, valuable mystically, financially and historically, and potential clues as to where to find them. While you still have a job to finish in cataloging this room, No doubt remains that a grand adventure awaits you at another time.The end…for now.        Please reload the page to restart.'
      }
      if (key =='s') {
        locale = 1
        displayedText= 'You move away from the paintings back to the center of the room. From here you can move Upstairs (A), to the display cases (d), or back to the paintings.'
      }
    }
  } 



//text puzzle adventure game
//use functions text, key, pressed
