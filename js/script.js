document.getElementById('dec-btn').onclick= function(){
    var counter=document.querySelector('#counter').innerHTML;
    if(counter==0){
        document.querySelector('#counter').innerHTML=0;

    }
    else{
        document.querySelector('#counter').innerHTML=counter-1;
    }

}

document.getElementById('inc-btn').onclick= function(){
    var counter=document.querySelector('#counter').innerHTML;
    if(counter==0){
        document.querySelector('#counter').innerHTML=0;

    }
    else{
        document.querySelector('#counter').innerHTML=Number(counter)+1;
    }

}

document.getElementById('reset-btn').onclick= function(){
    var counter=document.querySelector('#counter').innerHTML=0;
  

}