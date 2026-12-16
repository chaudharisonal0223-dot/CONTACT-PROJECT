let favoriteContacts = JSON.parse(localStorage.getItem('favorite'))||[];
let contactsDetail = JSON.parse(localStorage.getItem('contacts'))||[]
let contactSection = document.querySelector('.contacts-grid');

let displayCard = (contactObj) => {

  contactSection.innerHTML='';

  contactObj.forEach(contact => {
    contactSection.innerHTML += `<article class="contact-card" data-id="${contact.id}">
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

displayCard(favoriteContacts);

contactSection.addEventListener('click',(e)=>{
    let favIcon=e.target.closest('.star-icon');
    let favId = favIcon.closest('.contact-card').dataset.id;
    
    favoriteContacts=favoriteContacts.filter((favorite)=>{
        return favorite.id != favId
    })

    let contactIndex = contactsDetail.findIndex((contact)=>{
        return contact.id==favId
    })
    
    contactsDetail[contactIndex].favorite=false;
    localStorage.setItem('contacts', JSON.stringify(contactsDetail))
    localStorage.setItem('favorite',JSON.stringify(favoriteContacts));
    displayCard(favoriteContacts)
    
})