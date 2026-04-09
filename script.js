var TinputText=document.querySelector('#TinputText')
var lTime=document.querySelector('#lTime')
var btn=document.querySelector('#btn')
var totalSec=0
var intervalId=null

btn.addEventListener('click',()=>{
    let tmp=Number.parseInt(TinputText.value)
    totalSec=tmp*60
    intervalId=setInterval(() => {
        if(totalSec===0){
            clearInterval(intervalId)
        }
        let min=Math.floor(totalSec/60)
        let sec=totalSec%60
        min=min<10?`0${min}`:min
        sec=sec<10?`0${sec}`:sec
        lTime.innerHTML=`${min}:${sec}`
        totalSec-=1
    }, 1000);
})