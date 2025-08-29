/* Simple floating chatbot widget */
(function(){
  // Create chatbot button
  const chatBtn = document.createElement('button');
  chatBtn.id = 'chatbot-toggle';
  chatBtn.innerHTML = '<i class="bi bi-chat-dots"></i>';
  chatBtn.style.position = 'fixed';
  chatBtn.style.bottom = '32px';
  chatBtn.style.right = '32px';
  chatBtn.style.zIndex = '9999';
  chatBtn.style.width = '56px';
  chatBtn.style.height = '56px';
  chatBtn.style.borderRadius = '50%';
  chatBtn.style.background = '#00bcd4';
  chatBtn.style.color = '#fff';
  chatBtn.style.border = 'none';
  chatBtn.style.boxShadow = '0 4px 24px rgba(0,0,0,0.18)';
  chatBtn.style.fontSize = '1.7rem';
  chatBtn.style.display = 'flex';
  chatBtn.style.alignItems = 'center';
  chatBtn.style.justifyContent = 'center';
  chatBtn.style.cursor = 'pointer';
  chatBtn.title = 'Chat with us';

  // Create chatbot window
  const chatWin = document.createElement('div');
  chatWin.id = 'chatbot-window';
  chatWin.style.position = 'fixed';
  chatWin.style.bottom = '100px';
  chatWin.style.right = '32px';
  chatWin.style.width = '320px';
  chatWin.style.maxWidth = '90vw';
  chatWin.style.height = '420px';
  chatWin.style.background = '#fff';
  chatWin.style.borderRadius = '16px';
  chatWin.style.boxShadow = '0 8px 32px rgba(0,0,0,0.18)';
  chatWin.style.display = 'none';
  chatWin.style.flexDirection = 'column';
  chatWin.style.overflow = 'hidden';
  chatWin.style.zIndex = '10000';

  chatWin.innerHTML = `
    <div style="background:#00bcd4;color:#fff;padding:12px 16px;font-weight:600;display:flex;align-items:center;justify-content:space-between;">
      <span>Chatbot</span>
      <button id="chatbot-close" style="background:none;border:none;color:#fff;font-size:1.2rem;cursor:pointer;">&times;</button>
    </div>
    <div id="chatbot-messages" style="flex:1;overflow-y:auto;padding:12px;background:#e0f7fa;"></div>
    <form id="chatbot-form" style="display:flex;padding:8px 8px 8px 8px;background:#e0f7fa;gap:6px;">
      <input id="chatbot-input" type="text" placeholder="Type your message..." autocomplete="off" style="flex:1;padding:7px 10px;border-radius:8px;border:1px solid #00bcd4;outline:none;" />
      <button type="submit" style="background:#007c91;color:#fff;border:none;border-radius:8px;padding:7px 16px;font-weight:600;">Send</button>
    </form>
  `;


  document.body.appendChild(chatBtn);
  document.body.appendChild(chatWin);

  // Add hover effect for chatbot button
  chatBtn.addEventListener('mouseenter', function() {
    chatBtn.style.background = '#007c91';
    chatBtn.style.color = '#fff';
  });
  chatBtn.addEventListener('mouseleave', function() {
    chatBtn.style.background = '#00bcd4';
    chatBtn.style.color = '#fff';
  });

  // Add hover effect for close button
  const closeBtn = chatWin.querySelector('#chatbot-close');
  closeBtn.addEventListener('mouseenter', function() {
    closeBtn.style.color = '#ffffffff';
  });
  closeBtn.addEventListener('mouseleave', function() {
    closeBtn.style.color = '#ffffffff';
  });

  // Add hover effect for send button
  const sendBtn = chatWin.querySelector('button[type="submit"]');
  sendBtn.addEventListener('mouseenter', function() {
    sendBtn.style.background = '#00bcd4';
    sendBtn.style.color = '#fff';
  });
  sendBtn.addEventListener('mouseleave', function() {
    sendBtn.style.background = '#007c91';
    sendBtn.style.color = '#fff';
  });

  // Toggle chatbot
  chatBtn.onclick = function(){
    chatWin.style.display = chatWin.style.display === 'none' ? 'flex' : 'none';
  };
  chatWin.querySelector('#chatbot-close').onclick = function(){
    chatWin.style.display = 'none';
  };

  // Restore static botReply logic
  function botReply(q) {
    const lower = q.trim().toLowerCase();
    if(!lower) return 'Please type something!';
    if(/\b(hello|hi|hey|salam|assalam|assalamu)\b/.test(lower)) return 'Hello! I am the Drape Me.AI Assistant. How can I help you today?';
    if(lower.includes('who are you') || lower.includes('your name') || lower.includes('who is this') || lower.includes('who made you'))
      return 'I am the Drape Me.AI Chatbot, your virtual assistant for this website. I was created to help you with anything about Drape Me.AI!';
    if(lower.includes('what is this website') || lower.includes('what is drape me') || lower.includes('website name') || lower.includes('site name'))
      return 'This website is Drape Me.AI, a modern fashion and virtual try-on platform where you can shop, try outfits virtually, and get AI-powered style help.';
    if(lower.includes('how does') && (lower.includes('work') || lower.includes('website')))
      return 'Drape Me.AI lets you browse fashion, try on outfits virtually using AI, and shop for your favorite looks. Just explore the categories, use the Try-On feature, and add items to your cart!';
    if(lower.includes('home page'))
      return 'The Home page gives you an overview of Drape Me.AI, highlights featured products, and provides quick access to shop, try-on, and other main features.';
    if(lower.includes('about us'))
      return 'The About Us page explains the mission, vision, and technology behind Drape Me.AI, and how we help users find the perfect outfit using AI.';
    if(lower.includes('shop men'))
      return 'The Shop Men page lets you browse and purchase the latest men\'s fashion, filter by category, and add items to your cart.';
    if(lower.includes('shop women'))
      return 'The Shop Women page lets you explore and buy women\'s fashion, filter by style, and add your favorite outfits to the cart.';
    if(lower.includes('cart'))
      return 'The Cart page shows all the items you want to buy. You can update quantities, remove items, and proceed to checkout from here.';
    if(lower.includes('contact'))
      return 'The Contact page allows you to reach out to our support team for any questions or help. You can send a message or find our email and phone number.';
    if(lower.includes('feedback'))
      return 'On the Feedback page, you can share your thoughts, suggestions, or issues about Drape Me.AI. We value your feedback!';
    if(lower.includes('login'))
      return 'The Login page lets you securely sign in to your Drape Me.AI account to access personalized features and your order history.';
    if(lower.includes('register') || lower.includes('sign up'))
      return 'The Register page allows you to create a new account on Drape Me.AI. Fill in your details to get started!';
    if(lower.includes('tryon') || lower.includes('try on'))
      return 'The Try-On pages let you see how different outfits look on you using AI. You can upload a photo or use your camera for a virtual fitting experience.';
    if(lower.includes('how many pages') || lower.includes('list pages') || lower.includes('all pages'))
      return 'Drape Me.AI has these main pages: Home, About Us, Shop Men, Shop Women, Cart, Contact, Feedback, Login, Register, and 24 Try-On pages.';
    if(/^\s*(what|where|when|why|who|how)\b/.test(lower)) {
      if(lower.includes('order')) return 'To place an order, add items to your cart and click "Place Your Order".';
      if(lower.includes('return')) return 'For returns, please see our return policy or contact support.';
      if(lower.includes('help')) return 'I am here to help! Ask me anything about Drape Me.AI, shopping, try-on, or your account.';
      return 'That is a great question! I am the Drape Me.AI Assistant and can help with anything about this website, shopping, try-on, or your account.';
    }
    if(lower.includes('can you help') || lower.includes('help me'))
      return 'Yes! I am here to help you with anything about Drape Me.AI: shopping, try-on, your account, and more.';
    if(lower.includes('how are you')) return 'I am just code, but I am always ready to help you!';
    if(lower.includes('thank')) return 'You’re welcome! If you have more questions, just ask.';
    if(lower.includes('your job') || lower.includes('your work')) return 'My job is to help you use Drape Me.AI and answer your questions!';
    if(lower.includes('ai')) return 'Yes, Drape Me.AI uses artificial intelligence to help you try on outfits and get style advice.';
    return 'I am the Drape Me.AI Assistant. I can answer questions about this website, shopping, try-on, and your account. Try asking me about any page or feature!';
  }

  const messages = chatWin.querySelector('#chatbot-messages');
  const form = chatWin.querySelector('#chatbot-form');
  const input = chatWin.querySelector('#chatbot-input');

  function addMsg(text, from){
    const msg = document.createElement('div');
    msg.style.margin = '8px 0';
    msg.style.textAlign = from === 'user' ? 'right' : 'left';
    // Detect dark mode
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    let bg, color;
    if (isDark) {
      if (from === 'user') {
        bg = '#00bcd4'; color = '#fff';
      } else {
        bg = '#23202a'; color = '#00bcd4';
      }
    } else {
      if (from === 'user') {
        bg = '#00bcd4'; color =  '#060606ff';
      } else {
        bg = '#e0f7fa'; color = '#007c91';
      }
    }
    msg.innerHTML = `<span style="display:inline-block;padding:7px 13px;border-radius:12px;max-width:80%;background:${bg};color:${color};">${text}</span>`;
    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;
  }

  form.onsubmit = function(e){
    e.preventDefault();
    const val = input.value.trim();
    if(!val) return;
    addMsg(val, 'user');
    setTimeout(()=>{
      addMsg(botReply(val), 'bot');
    }, 500);
    input.value = '';
  };

  // Enhance chatbot window for dark mode
  function applyChatbotTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if (isDark) {
      chatWin.style.background = '#18171c';
      chatWin.style.boxShadow = '0 8px 32px rgba(0,0,0,0.45)';
      chatWin.querySelector('div').style.background = '#007c91';
      chatWin.querySelector('div').style.color = '#fff';
      chatWin.querySelector('#chatbot-messages').style.background = '#23202a';
      chatWin.querySelector('#chatbot-form').style.background = '#23202a';
      chatWin.querySelector('#chatbot-input').style.background = '#18171c';
      chatWin.querySelector('#chatbot-input').style.color = '#fff';
      chatWin.querySelector('#chatbot-input').style.border = '1px solid #00bcd4';
      chatWin.querySelector('button[type="submit"]').style.background = '#00bcd4';
      chatWin.querySelector('button[type="submit"]').style.color = '#fff';
    } else {
      chatWin.style.background = '#fff';
      chatWin.style.boxShadow = '0 8px 32px rgba(0,0,0,0.18)';
      chatWin.querySelector('div').style.background = '#00bcd4';
      chatWin.querySelector('div').style.color = '#fff';
      chatWin.querySelector('#chatbot-messages').style.background = '#e0f7fa';
      chatWin.querySelector('#chatbot-form').style.background = '#e0f7fa';
      chatWin.querySelector('#chatbot-input').style.background = '#fff';
      chatWin.querySelector('#chatbot-input').style.color = '#007c91';
      chatWin.querySelector('#chatbot-input').style.border = '1px solid #00bcd4';
      chatWin.querySelector('button[type="submit"]').style.background = '#007c91';
      chatWin.querySelector('button[type="submit"]').style.color = '#fff';
    }
  }
  // Apply theme on load and when theme changes
  applyChatbotTheme();
  const observer = new MutationObserver(applyChatbotTheme);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
})();
