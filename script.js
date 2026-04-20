// State Management
let bookings = JSON.parse(localStorage.getItem('secrets_bookings')) || [];
let currentBooking = null;

// DOM Elements
const bookingForm = document.getElementById('bookingForm');
const paymentModal = document.getElementById('paymentModal');
const adminPanel = document.getElementById('adminPanel');
const bookingList = document.getElementById('bookingList');

// --- Booking Logic ---

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    currentBooking = {
        id: Date.now(),
        name: document.getElementById('custName').value,
        phone: document.getElementById('custPhone').value,
        service: document.getElementById('serviceType').value,
        date: document.getElementById('eventDate').value,
        notes: document.getElementById('notes').value,
        paid: false,
        status: 'Pending'
    };

    // Open Payment Modal
    paymentModal.classList.add('active');
});

function simulatePayment() {
    const statusDiv = document.getElementById('paymentStatus');
    statusDiv.innerHTML = `<i class="fas fa-spinner fa-spin" style="font-size: 2rem; color: var(--accent);"></i><p style="margin-top: 1rem;">Processing Secure Payment...</p>`;

    setTimeout(() => {
        currentBooking.paid = true;
        currentBooking.status = 'Confirmed';
        bookings.push(currentBooking);
        saveBookings();
        
        statusDiv.innerHTML = `
            <i class="fas fa-check-circle" style="font-size: 3.5rem; color: #4CAF50; margin-bottom: 1rem;"></i>
            <h3>Booking Confirmed!</h3>
            <p>Your appointment has been successfully scheduled.</p>
            <button onclick="closeModal()" class="book-btn" style="margin-top: 1.5rem; width: 100%;">Close</button>
        `;
        
        bookingForm.reset();
        renderAdminDashboard();
    }, 2000);
}

function closeModal() {
    paymentModal.classList.remove('active');
    // Reset payment status for next time
    document.getElementById('paymentStatus').innerHTML = `<button class="book-btn" onclick="simulatePayment()" style="width: 100%;">Pay via UPI / Card</button>`;
}

// --- Admin Logic ---

function toggleAdmin() {
    if (adminPanel.style.display === 'none') {
        const pin = prompt("Enter Admin PIN:");
        if (pin === "123456") { // Updated Admin PIN
            adminPanel.style.display = 'block';
            window.scrollTo({ top: adminPanel.offsetTop - 100, behavior: 'smooth' });
            renderAdminDashboard();
        } else {
            alert("Unauthorized Access");
        }
    } else {
        adminPanel.style.display = 'none';
    }
}

function renderAdminDashboard() {
    bookingList.innerHTML = '';
    
    if (bookings.length === 0) {
        bookingList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-dim);">No bookings yet.</p>';
        return;
    }

    bookings.forEach(booking => {
        const card = document.createElement('div');
        card.className = 'service-card';
        card.style.textAlign = 'left';
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 1rem;">
                <h3 style="font-size: 1.2rem; margin: 0;">${booking.name}</h3>
                <span style="padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; background: ${booking.paid ? '#4CAF50' : '#f44336'}; color: #fff;">
                    ${booking.paid ? 'PAID' : 'UNPAID'}
                </span>
            </div>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><i class="fas fa-phone" style="width: 20px; color: var(--accent);"></i> ${booking.phone}</p>
            <p style="font-size: 0.9rem; margin-bottom: 0.5rem;"><i class="fas fa-calendar" style="width: 20px; color: var(--accent);"></i> ${booking.date}</p>
            <p style="font-size: 0.9rem; margin-bottom: 1rem;"><i class="fas fa-sparkles" style="width: 20px; color: var(--accent);"></i> ${booking.service}</p>
            <div style="border-top: 1px solid var(--glass-border); padding-top: 1rem; display: flex; gap: 10px;">
                <button onclick="deleteBooking(${booking.id})" style="background: rgba(244, 67, 54, 0.1); border: 1px solid #f44336; color: #f44336; padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 0.8rem;">Delete</button>
                <button onclick="window.open('tel:${booking.phone}')" style="background: rgba(212, 175, 55, 0.1); border: 1px solid var(--accent); color: var(--accent); padding: 5px 10px; border-radius: 5px; cursor: pointer; font-size: 0.8rem;">Call Now</button>
            </div>
        `;
        bookingList.appendChild(card);
    });
}

function deleteBooking(id) {
    if (confirm('Are you sure you want to delete this booking?')) {
        bookings = bookings.filter(b => b.id !== id);
        saveBookings();
        renderAdminDashboard();
    }
}

function saveBookings() {
    localStorage.setItem('secrets_bookings', JSON.stringify(bookings));
}

// Initial render if admin panel is open
if (adminPanel.style.display !== 'none') {
    renderAdminDashboard();
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});
