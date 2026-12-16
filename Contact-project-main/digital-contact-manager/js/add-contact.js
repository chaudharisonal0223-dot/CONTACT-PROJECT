let contactDetail = JSON.parse(localStorage.getItem('contacts'))||[];

let $ = (id) =>{
    return document.getElementById(id);
}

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
    let firstName = $("firstName").value;
    let lastname = $("lastName").value;
    let pnumber = $("primaryPhone").value;
    // let anumber = $("altPhone").value;
    let email = $("email").value;
    let category = $("category").value;
    
    
    console.log("submit");

    let errMessage = validation(firstName,lastname,pnumber,email);

    if(errMessage==0){
        return;
    }

    let contactObj = {
        id:Date.now(),
        firstName,
        lastname,
        "phoneNumber":pnumber,
        favorite:false,
        email,
        category
    }
    contactDetail.push(contactObj);
    console.log(contactDetail);
    localStorage.setItem('contacts',JSON.stringify(contactDetail));
    formControl.reset() 
        
}


formControl.addEventListener("submit",formSubmit)


