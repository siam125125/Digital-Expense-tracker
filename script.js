const mainBalance=document.getElementById("main-balance")
const itemInput=document.getElementById("item");
const amountInput=document.getElementById("amount");
const transtype=document.getElementById("categoryinput")
const addBtn=document.getElementById("addtrans");
 

let transactions = JSON.parse(localStorage.getItem("myTransactions")) || [];
function saveToLocalStorage(){
    localStorage.setItem("myTransactions",JSON.stringify(transactions));
}

addBtn.addEventListener("click",()=>{
    const itemValue=itemInput.value;
    const amountValue=amountInput.value;
    const inputType=transtype.value;

    
    const transaction={
        id:Date.now(),
        item:itemValue,
        amount:Number(amountValue),
        type:inputType

    };


 
saveToLocalStorage();
transactions.push("saved",transaction);


})