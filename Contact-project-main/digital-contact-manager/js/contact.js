let $ = (id) => {
  return document.getElementById(id);
}
let contact_container = $("contact-container")
// console.log(contact_container);

let contactDetail = JSON.parse(localStorage.getItem('contacts')) || [];
// console.log(contactDetail[0].lastname.split(" ")[0][0]);




let remainderId = null;

let displayCard = (contactObj) => {

  contact_container.innerHTML=''
  contactObj.forEach(contact => {
    contact_container.innerHTML += `<article class="contact-card" data-id="${contact.id}">
                <div class="card-header-bar">
                  <div class="avatar-wrapper">
                    <div class="avatar-circle avatar-purple">${contact.firstName.split(" ")[0][0]}${contact.lastname.split(" ")[0][0]}</div>
                    
                  </div>
                  <div class="card-badges">
                    <span class="badge badge-family">${contact.category}</span>
                  </div>
                </div>
                <div class="card-body">
                  <div class="fullName">
                    <h3 class="contact-name"><a href="contact-details.html">${contact.firstName} ${contact.lastname}</a></h3>
                  
                    <span class="favorite-star" title="Starred Favorite">
            <svg class="star-icon ${(contact.favorite) ? 'star-active' : 'star-inactive'}" viewBox="0 0 24 24">
              <polygon
                points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2">
              </polygon>
            </svg>
          </span>
                  </div>
                  <div class="contact-meta-list">
                    <div class="contact-meta-item">
                      <span class="meta-icon">&#128222;</span>
                      <a href="tel:+15551122334">${contact.phoneNumber}</a>
                    </div>
                    <div class="contact-meta-item">
                      <span class="meta-icon">&#9993;</span>
                      <a href="mailto:amanda.brooks@familyhub.org">${contact.email}</a>
                    </div>
                  </div>
                </div>
                <div class="card-actions">
                  <div class="card-actions-left">
                    <a href="contact-details.html" class="btn btn-secondary btn-sm">View</a>
                    <a href="edit-contact.html?id=${contact.id}" class="btn btn-secondary btn-sm">Edit</a>
                  </div>
                  <a href="#delete-modal" class="btn btn-danger-outline btn-sm">Delete</a>
                </div>
              </article>`
  });
}

displayCard(contactDetail);

let favIcon=document.querySelector('.favorite-star');


contact_container.addEventListener('click', (e) => {
  // console.log(e.target.closest('.favorite-star .star-icon'));
  

  // console.log(e.target.closest('.card-actions .btn-danger-outline'));
  let Delete_icon = e.target.closest('.card-actions .btn-danger-outline');
  if (!Delete_icon) {
    return;
  }
  let delete_card = Delete_icon.closest('#contact-container .contact-card');
  remainderId = delete_card.dataset.id;


  let deleteObj = contactDetail.find((element) => {
    return remainderId == element.id
  })
  $('delete_name').textContent = `${deleteObj.firstName} ${deleteObj.lastname}`


  // let favIcon = e.target.closest('.favorite-star .star-icon');
  
})




let fav_contacts = JSON.parse(localStorage.getItem('favorite'))||[];

contact_container.addEventListener('click',(e)=>{
  favIcon=e.target.closest('.favorite-star');
  if (!favIcon) {
    return;
  }

  let favoriteId = favIcon.closest('.contact-card').dataset.id;

  let favoriteCard = contactDetail.find(contact => {
    return favoriteId == contact.id;
  })

  let favoriteIndex = fav_contacts.findIndex(favorite => {
    return favorite.id == favoriteId
  })
  
  let contactIndex = contactDetail.findIndex((contact) => {
    return favoriteId == contact.id
  })

  if (favoriteIndex != -1) {
    contactDetail[contactIndex].favorite = false;
    fav_contacts=fav_contacts.filter(favorite => {
      return favorite.id != favoriteId;
    })
  }else {
    contactDetail[contactIndex].favorite = true;
    fav_contacts.push(favoriteCard);
  }
   
  localStorage.setItem('contacts', JSON.stringify(contactDetail))
  localStorage.setItem('favorite', JSON.stringify(fav_contacts));
  displayCard(contactDetail)

})

$('modal-delete-btn').addEventListener('click', () => {
  console.log("hello");
  contactDetail = contactDetail.filter(element => {
    return remainderId != element.id
  })

  localStorage.setItem('contacts', JSON.stringify(contactDetail));
  remainderId = null;
})



let searchInput = $("search-contact");
console.log(searchInput);

searchInput.addEventListener('input', (e) => {

  let keyword = e.target.value;


  let searchContact = contactDetail.filter((contact) => {
    return contact.firstName.toLowerCase().includes(keyword.trim().toLowerCase());
  })
  console.log(searchContact);
  displayCard(searchContact)
})
