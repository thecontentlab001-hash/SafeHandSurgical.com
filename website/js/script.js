document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const isVisible = navLinks.style.display === 'flex';
      navLinks.style.display = isVisible ? 'none' : 'flex';
      navLinks.style.flexDirection = 'column';
      navLinks.style.position = 'absolute';
      navLinks.style.top = '80px';
      navLinks.style.left = '0';
      navLinks.style.width = '100%';
      navLinks.style.background = 'rgba(255, 255, 255, 0.98)';
      navLinks.style.padding = '2rem 0';
      navLinks.style.boxShadow = 'var(--shadow-md)';
    });
  }

  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.style.background = 'rgba(255, 255, 255, 0.98)';
      navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.boxShadow = 'var(--shadow-sm)';
    }
  });

  // Appointment Form Submission Handler (Mailto)
  const appointmentForm = document.getElementById('appointmentForm');
  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submitBtn');
      const originalText = submitBtn.innerText;
      
      submitBtn.innerText = 'Preparing Email...';
      submitBtn.disabled = true;

      const formData = new FormData(appointmentForm);
      const data = Object.fromEntries(formData.entries());

      const doctorEmail = "bbkdr.alokagrawal@gmail.com";
      const subject = `New Appointment Request: ${data.name || 'Patient'}`;
      
      let body = `Hello Dr. Alok Agarwal / Admin,\n\n`;
      body += `A new appointment request has been submitted. Details below:\n\n`;
      body += `--- PATIENT DETAILS ---\n`;
      body += `Name: ${data.name}\n`;
      body += `Phone: ${data.phone}\n`;
      body += `Email: ${data.email}\n`;
      body += `Date Requested: ${data.date}\n`;
      body += `Preferred Time: ${data.time}\n`;
      body += `Service/Consultation Type: ${data.service}\n\n`;
      
      if(data.message && data.message.trim() !== "") {
        body += `--- MEDICAL CONCERN ---\n${data.message}\n\n`;
      }
      body += `Please contact the patient to confirm the appointment slot.\n\nSent from Elite Surgical Website.`;

      window.location.href = `mailto:${doctorEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setTimeout(() => {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        alert("Your email client has been opened to send the request securely to Dr. Agarwal.");
        appointmentForm.reset();
      }, 500);
    });
  }

  // Feedback Form Submission Handler (Mailto)
  const feedbackForm = document.getElementById('feedbackForm');
  if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('submitFeedbackBtn');
      const originalText = submitBtn.innerText;
      
      submitBtn.innerText = 'Preparing Review...';
      submitBtn.disabled = true;

      const formData = new FormData(feedbackForm);
      const data = Object.fromEntries(formData.entries());

      const doctorEmail = "bbkdr.alokagrawal@gmail.com";
      const subject = `Patient Feedback: ${data.ptName} - ${data.rating} Stars`;
      
      let body = `Hello Dr. Alok Agarwal / Admin,\n\n`;
      body += `A new patient review has been submitted via the website:\n\n`;
      body += `--- FEEDBACK DETAILS ---\n`;
      body += `Patient Name: ${data.ptName}\n`;
      body += `Treatment: ${data.treatment}\n`;
      body += `Rating: ${data.rating} out of 5 Stars\n\n`;
      body += `--- COMMENTS ---\n${data.review}\n\n`;
      body += `Thank you,\nElite Surgical Website Automated System.`;

      window.location.href = `mailto:${doctorEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      setTimeout(() => {
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        alert("Your email client has been opened to securely send your rating directly to the clinic. Thank you!");
        feedbackForm.reset();
      }, 500);
    });
  }

  // ==========================================
  // AI Chat Assistant System
  // ==========================================
  const fabChatBtn = document.getElementById('openChatBtn');
  if (fabChatBtn) {
    // Inject HTML dynamically
    const chatHTML = `
      <div class="chat-widget" id="aiChatWidget">
        <div class="chat-header">
          <h4>Virtual Assistant (AI)</h4>
          <button class="close-chat" id="closeChatBtn">&times;</button>
        </div>
        <div class="chat-body" id="chatBody">
          <div class="chat-msg bot">Hello! I am Dr. Agarwal's AI Assistant. How can I help you today? Please briefly describe your symptoms. <br><br><em>(Disclaimer: I am an AI, not a doctor. This does not replace professional medical advice.)</em></div>
          <div class="typing-indicator" id="typingIndicator">
            <span></span><span></span><span></span>
          </div>
        </div>
        <div class="chat-footer">
          <input type="text" class="chat-input" id="chatInput" placeholder="Type your symptoms here..." autocomplete="off">
          <button class="chat-send" id="chatSendBtn">➤</button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatHTML);

    const chatWidget = document.getElementById('aiChatWidget');
    const closeBtn = document.getElementById('closeChatBtn');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const typingIndicator = document.getElementById('typingIndicator');

    // Toggle Chat
    fabChatBtn.addEventListener('click', () => {
      chatWidget.classList.add('active');
      chatInput.focus();
    });
    closeBtn.addEventListener('click', () => {
      chatWidget.classList.remove('active');
    });

    // Send Message Logic
    const sendMessage = () => {
      const text = chatInput.value.trim();
      if (!text) return;
      
      // Append user message
      const userMsg = document.createElement('div');
      userMsg.className = 'chat-msg user';
      userMsg.innerText = text;
      chatBody.insertBefore(userMsg, typingIndicator);
      
      chatInput.value = '';
      chatBody.scrollTop = chatBody.scrollHeight;
      
      // Show typing indicator
      typingIndicator.style.display = 'block';
      chatBody.scrollTop = chatBody.scrollHeight;

      // Bot Response processing after simulated delay
      setTimeout(() => {
        typingIndicator.style.display = 'none';
        
        const responseText = processNLP(text.toLowerCase());
        
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-msg bot';
        botMsg.innerHTML = responseText;
        chatBody.insertBefore(botMsg, typingIndicator);
        
        chatBody.scrollTop = chatBody.scrollHeight;
      }, 1500 + Math.random() * 1000); // 1.5 to 2.5 seconds thinking time
    };

    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });

    // Simulated Keyword NLP Engine
    function processNLP(input) {
      const words = input.split(' ');
      
      // Category: Hernia / Abdomen
      if (input.includes('hernia') || input.includes('bulge') || input.includes('stomach') || input.includes('abdomen') || input.includes('swelling in groin')) {
        return `It sounds like you may be experiencing symptoms related to a Hernia or abdominal muscle wall defect. Dr. Agarwal specializes in Laparoscopic (minimally invasive) Hernia repairs which result in less pain and faster recovery.<br><br><strong>Action Required:</strong> Only a physical examination can confirm a hernia. <br><a href="appointment.html" style="color:var(--secondary); font-weight:bold; text-decoration:underline;">Click to Book a Priority Consultation Now</a>`;
      }
      
      // Category: Laser / Proctology
      else if (input.includes('piles') || input.includes('fissure') || input.includes('blood') || input.includes('bleeding') || input.includes('pain while passing') || input.includes('veins') || input.includes('laser')) {
        return `These symptoms are very common and can point towards hemorrhoids (piles), fissures, or fistulas. Please don't worry. Dr. Agarwal uses highly advanced, relatively painless <strong>Laser Surgery</strong> for these exact conditions, offering same-day discharge.<br><br><strong>Action Required:</strong> Delaying treatment can cause complications. Let the expert take a look. <br><a href="appointment.html" style="color:var(--secondary); font-weight:bold; text-decoration:underline;">Click to Book a Priority Consultation Now</a>`;
      }
      
      // Category: Gallbladder
      else if (input.includes('stone') || input.includes('gallbladder') || input.includes('vomiting') || input.includes('sharp pain')) {
        return `Sharp pain or vomiting can be signs of Gallbladder stones or an acute infection. It is highly recommended to get an ultrasound done. Dr. Agarwal performs Laparoscopic Cholecystectomies (keyhole removal), leaving minimal scarring.<br><br><strong>Action Required:</strong> Please don't ignore sharp pain. <br><a href="appointment.html" style="color:var(--secondary); font-weight:bold; text-decoration:underline;">Click to Book a Priority Consultation Now</a>`;
      }
      
      // Category: General Assent
      else {
        return `Thank you for sharing that with me. The symptoms you've described require a proper clinical evaluation to determine the root cause safely. Dr. Agarwal brings decades of surgical expertise to ensure his patients get the right diagnosis the first time.<br><br><strong>Recommendation:</strong> Do not wait for symptoms to worsen. Have peace of mind by seeing the surgeon.<br><a href="appointment.html" style="color:var(--secondary); font-weight:bold; text-decoration:underline;">Click to Book a Priority Consultation Now</a>`;
      }
    }
  }
});
