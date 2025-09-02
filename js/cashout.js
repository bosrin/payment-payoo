document.getElementById('btn-cash-out')
.addEventListener('click',function(event){
    event.preventDefault();
    console.log('cash out button clicked')
const cashout = document.getElementById('input-cash-out').value;
const cashoutNumber = parseFloat(cashout);
const pinNumber = document.getElementById('input-cash-out-pin-number').value;
console.log(cashout, pinNumber);
// Wrong way to verify pin number
if(pinNumber === '3891'){
     // Cash out to the account
        const balance = document.getElementById('account-balance').innerText;
       const balanceNumber = parseFloat(balance);
    // console.log('money is reducing')

    // reduce the balance
    const newBalance = balance - cashoutNumber;
    // Update the ui 
    document.getElementById('account-balance').innerText = newBalance;
}
else {
    alert('Falied to cash. Please try again')
}



});