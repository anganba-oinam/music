let n=document.querySelectorAll(".drum").length;
for(let i=0;i<=n;i++){
document.querySelectorAll(".drum")[i].addEventListener("click",function ()
{
    if(this.innerHTML==="w")
    {
    const sound = new Audio('./sounds/crash.mp3');
sound.play();}
  if(this.innerHTML==="a")
    {
    const sound = new Audio('./sounds/kick-bass.mp3');
    sound.play();
}

      else if(this.innerHTML==="s")
    {
    const sound = new Audio('./sounds/snare.mp3');
    sound.play();}  
    else if(this.innerHTML==="d")
    {
    const sound = new Audio('./sounds/tom-1.mp3');
    sound.play();}
      else if(this.innerHTML==="j")
    {
    const sound = new Audio('./sounds/tom-2.mp3');
    sound.play();}
      else if(this.innerHTML==="k")
    {
    const sound = new Audio('./sounds/tom-3.mp3');
    sound.play();}
      else if(this.innerHTML==="l")
    {
    const sound = new Audio('./sounds/tom-4.mp3');
    sound.play();
}
}
);
}
  