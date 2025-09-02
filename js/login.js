
// // step-1 set event handler
// document.getElementById('button-login')
// .addEventListener('click', function(event){

//     // step-2 prevent default behavior (prevent reloading browser)
//     event.preventDefault();
//     console.log('login button clicked');
// // step-3 get the phone-number
// const phoneNumber = document.getElementById('phone-number').value;
// const pinNumber = document.getElementById('pin-number').value;
// console.log(phoneNumber,pinNumber)


// // step-4 validate phone and pin

// //  this is temporary . You should do like this
// if (phoneNumber=== '5' && pinNumber=== '3982'){
//     console.log('you are logged in');
// }
// //  step-5 allow user to use the website
// else{
//     alert('wrong phone number or pin');
// }
// })





document.getElementById('button-login')
.addEventListener('click',function(event){
      event.preventDefault();
      const phoneNumber = document.getElementById('phone-number').value;
 const pinNumber = document.getElementById('pin-number').value;
 console.log(phoneNumber,pinNumber)
if (phoneNumber=== '20315' && pinNumber=== '3891'){
    console.log('you are logged in');
    window.location.href = '/home.html';
 }
 else{
     alert('wrong phone number or pin');
 }
});
