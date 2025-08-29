
const FEED_KEY = 'drape-feedbacks';

function getFeedbacks(){ try { return JSON.parse(localStorage.getItem(FEED_KEY)) || []; } catch(e){ return []; } }
function saveFeedbacks(list){ localStorage.setItem(FEED_KEY, JSON.stringify(list)); }

function renderHomeTestimonials(){
  const wrap = document.getElementById('testimonials');
  if(!wrap) return;
  const list = getFeedbacks();
  if(list.length === 0){
    wrap.innerHTML = '<p class="text-secondary">No feedback yet. Be the first to share your experience!</p>';
    return;
  }
  wrap.innerHTML = '';
  list.slice(-6).reverse().forEach(f => {
    const col = document.createElement('div');
    col.className = 'col-12 col-md-6 col-lg-4';
    col.innerHTML = `
      <div class="card h-100 p-3 hover-lift">
        <div class="d-flex align-items-center mb-2 gap-2">
          <i class="bi bi-person-circle fs-4"></i>
          <div><strong>${f.name}</strong><div class="small text-secondary">Rating: ${'★'.repeat(f.rating)}${'☆'.repeat(5-f.rating)}</div></div>
        </div>
        <p class="mb-0">${f.message}</p>
      </div>
    `;
    wrap.appendChild(col);
  });
}

function setupFeedbackForm(){
  const form = document.getElementById('feedbackForm');
  if(!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if(!form.checkValidity()){
      form.classList.add('was-validated');
      return;
    }
    const data = {
      name: document.getElementById('fName').value.trim(),
      rating: Math.min(5, Math.max(1, parseInt(document.getElementById('fRating').value))),
      message: document.getElementById('fMessage').value.trim(),
      ts: Date.now()
    };
    const list = getFeedbacks();
    list.push(data);
    saveFeedbacks(list);
    document.getElementById('feedbackSuccess').classList.remove('d-none');
    // Live preview update
    renderFeedbackPreview();
  });
}

function renderFeedbackPreview(){
  const wrap = document.getElementById('feedbackPreview');
  if(!wrap) return;
  const list = getFeedbacks().slice(-6).reverse();
  wrap.innerHTML = '';
  list.forEach(f => {
    const div = document.createElement('div');
    div.className = 'border rounded p-3';
    div.innerHTML = `<strong>${f.name}</strong> — Rating: ${f.rating}/5<br>${f.message}`;
    wrap.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderHomeTestimonials();
  setupFeedbackForm();
  renderFeedbackPreview();
});
