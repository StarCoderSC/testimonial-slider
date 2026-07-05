const testimonials = [
  {
    name: "Cherise G",
    photoUrl: "https://plus.unsplash.com/premium_photo-1670071482460-5c08776521fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "This is simply unbelievable! I would be lost without Apple. The very best. No able to tell you how happy i am with Apple.",
  },
  {
    name: "Rosetta Q",
    photoUrl: "https://plus.unsplash.com/premium_photo-1770404599615-6b142a7d6603?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "I would also like to say thank you to all your staff. Wow what great service. I love it! Apple impressed me on multiple levels.",
  },

  {
    name: "Constantine V",
    photoUrl: "https://plus.unsplash.com/premium_photo-1664392142992-99109ee32054?q=80&w=877&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    text: "Thank you for making it painless, pleasant and most of all hassle free! I wish i would have thought of it first. The very best.",
  },

]

const imageEl = document.querySelector('img');
const textEl = document.querySelector('.text');
const usernameEl = document.querySelector('.username');

let idx = 0;

updateTestimonial();

function updateTestimonial() {
  const { name, photoUrl, text } = testimonials[idx];

  imageEl.src = photoUrl;
  textEl.innerText = text;
  usernameEl.innerText = name;

  idx++

  if (idx === testimonials.length) {
    idx = 0;
  }
  setTimeout(() => {
    
    updateTestimonial();
  
  }, 10000);
}