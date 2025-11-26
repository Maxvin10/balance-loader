const textinput = document.querySelector('.textinput');
const clicking = document.querySelector('.clickme');
const int_3 = document.querySelector('.btn-3');
const int_5 = document.querySelector('.btn-5');
const int_7 = document.querySelector('.btn-7');
const int_9 = document.querySelector('.btn-9');

let num_3 = 3;
let num_5 = 5;
let num_7 = 7;
let num_9 = 9;


clicking.addEventListener('click', () =>{
    let intinput = Number(textinput.value);
    textinput.value = "";
    if(intinput <= num_3 + num_5 + num_7 + num_9){
        if(intinput > 0 && num_3 > 0){
            let ave = Math.min(intinput, num_3);
            num_3 -= ave;
            intinput -= ave;
            int_3.textContent = num_3;
        for(let i = 1; i <= ave; i++){
            setTimeout(() => {
                num_3 ++;
                int_3.textContent = num_3;
            }, i * 1000);
        }
        }
        if(intinput > 0 && num_5 > 0){
            let ave = Math.min(intinput, num_5);
            num_5 -= ave;
            intinput -= ave;
            int_5.textContent = num_5;
        for(let i = 1; i <= ave; i++){
            setTimeout(() => {
                num_5 ++;
                int_5.textContent = num_5;
            }, i * 1000);
        }
        }
        if(intinput > 0 && num_7 > 0){
            let ave = Math.min(intinput, num_7);
            num_7 -= ave;
            intinput -= ave;
            int_7.textContent = num_7;
        for(let i = 1; i <= ave; i++){
            setTimeout(() => {
                num_7 ++;
                int_7.textContent = num_7;
            }, i * 1000); 
        }
        }
        if(intinput > 0 && num_9 > 0){
            let ave = Math.min(intinput, num_9);
            num_9 -= ave;
            intinput -= ave;
            int_9.textContent = num_9;
        for(let i = 1; i <= ave; i++){
            setTimeout(() => {
                num_9 ++;
                int_9.textContent = num_9;
            }, i * 1000);
        }
        }
    } else {
        alert("Son juda katta");
    }

})