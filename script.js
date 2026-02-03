function scrollToContact(){
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth"
  });
}

// Handle contact form submission
document.addEventListener('DOMContentLoaded', function() {
  // Mobile menu toggle
  const menuBtn = document.querySelector('.menu');
  const header = document.querySelector('.header');
  const navLinks = document.querySelectorAll('.nav-list a');

  if(menuBtn && header){
    menuBtn.addEventListener('click', function(){
      header.classList.toggle('nav-open');
    });
  }

  // Close mobile menu when a nav link is clicked
  if(navLinks && navLinks.length){
    navLinks.forEach(function(link){
      link.addEventListener('click', function(){
        if(header.classList.contains('nav-open')) header.classList.remove('nav-open');
      });
    });
  }
  const contactForm = document.getElementById('contactForm');
  const messageResponse = document.getElementById('messageResponse');
  
  if(contactForm) {
    contactForm.addEventListener('submit', function(e) {
      // Formspree will handle the submission automatically
      // Show a success message after form submits
      setTimeout(function() {
        messageResponse.style.display = 'block';
        messageResponse.style.color = '#4CAF50';
        messageResponse.textContent = '✓ Message sent successfully! I\'ll get back to you soon.';
        contactForm.reset();
        setTimeout(function() {
          messageResponse.style.display = 'none';
        }, 5000);
      }, 500);
    });
  }
});