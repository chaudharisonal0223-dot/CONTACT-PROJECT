let url = new URLSearchParams(window.location.search);
let editId = url.get('id');
let contactDetail = JSON.parse(localStorage.getItem('contacts')) || [];
let $ = (id) => {
  return document.getElementById(id);
}

let index = contactDetail.findIndex((ele)=>{
    return ele.id==editId;
})

let firstName = $("firstName");
let lastName = $("lastName");
let primaryPhone = $("primaryPhone");
let email = $("email");
let category = $("category");

firstName.value=contactDetail[index].firstName;

lastName.value=contactDetail[index].lastname;
primaryPhone.value=contactDetail[index].phoneNumber;
email.value=contactDetail[index].email;
category.value=contactDetail[index].category;

let formControl = $("form-handle");

const validation = (firstName,lastname,pnumber,email)=>{

     if(firstName.trim() ==''){
        $("alert-fname").classList.remove("d-none");
        $("alert-fname").textContent = `First name required`;
        return 0;
     }
    if (firstName.length<3) {
        $("alert-fname").classList.remove("d-none");
        $("alert-fname").textContent = `Invalid First name`;
        return 0;
    }
        $("alert-fname").classList.add("d-none");

    if(lastname.trim() == ''){
        $("alert-lname").classList.remove("d-none");
        $("alert-lname").textContent = `Last name required`;
        return 0;
    }
    if (lastname.length<3) {
        $("alert-lname").classList.remove("d-none");
        $("alert-lname").textContent = `Invalid Last name`;
        return 0;   
    }
    $("alert-lname").classList.add("d-none");

    if(pnumber.trim() == ''){
        $("number_alert").classList.remove("d-none");
        $("number_alert").textContent = `mobile number required`;
        return 0;
    }
    if (pnumber.length!=10) {
        $("number_alert").classList.remove("d-none");
        $("number_alert").textContent = `required 10 digit`;
        return 0;   
    }
    $("number_alert").classList.add("d-none");

let email_regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!email_regex.test(email)){
        $("email_alert").classList.remove("d-none");
        $("email_alert").textContent = `Invalid Email`;
        return 0;
    }
    $("email_alert").classList.add("d-none");

    }



    
const formSubmit = (e) =>{
    e.preventDefault();
    
    
    console.log("submit");

    let errMessage = validation(firstName.value,lastName.value,primaryPhone.value,email.value);

    if(errMessage==0){
        return;
    }

    let contactObj = {
        id:editId,
        firstName:firstName.value,
        lastname:lastName.value,
        "phoneNumber":primaryPhone.value,
        email:email.value,
        category:category.value
    }

    console.log(contactObj);
    

    contactDetail[index] = contactObj;

    console.log(contactDetail);
    localStorage.setItem('contacts',JSON.stringify(contactDetail));
        
}


formControl.addEventListener("submit",formSubmit)

$('edit-save').addEventListener('click',()=>{
    window.location.href='contacts.html'
})




console.log(firstName);

