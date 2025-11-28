// CV Builder Functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize CV preview with default values
    updateCVPreview();
    
    // Form input event listeners
    document.getElementById('fullName').addEventListener('input', updateCVPreview);
    document.getElementById('email').addEventListener('input', updateCVPreview);
    document.getElementById('phone').addEventListener('input', updateCVPreview);
    document.getElementById('idNumber').addEventListener('input', updateCVPreview);
    document.getElementById('address').addEventListener('input', updateCVPreview);
    document.getElementById('profile').addEventListener('input', updateCVPreview);
    
    // Template selection
    document.querySelectorAll('.template-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.template-option').forEach(opt => {
                opt.classList.remove('active', 'border-primary');
                opt.classList.add('border');
            });
            this.classList.add('active', 'border-primary');
            this.classList.remove('border');
            
            updateCVPreview();
        });
    });
    
    // Color scheme selection
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.color-option').forEach(opt => {
                opt.classList.remove('active', 'border-3');
            });
            this.classList.add('active', 'border-3');
            
            updateCVPreview();
        });
    });
    
    // Font selection
    document.querySelectorAll('.font-option').forEach(option => {
        option.addEventListener('click', function() {
            document.querySelectorAll('.font-option').forEach(opt => {
                opt.classList.remove('active', 'border-primary');
                opt.classList.add('border');
            });
            this.classList.add('active', 'border-primary');
            this.classList.remove('border');
            
            updateCVPreview();
        });
    });
    
    // Font size slider
    document.getElementById('fontSize').addEventListener('input', function() {
        document.getElementById('fontSizeValue').textContent = this.value + 'px';
        updateCVPreview();
    });
    
    // Template preview buttons
    document.querySelectorAll('.preview-template').forEach(button => {
        button.addEventListener('click', function() {
            const template = this.getAttribute('data-template');
            alert(`Previewing ${template} template. In a full implementation, this would show a modal with the template preview.`);
        });
    });
    
    // Download PDF button
    document.getElementById('download-pdf').addEventListener('click', function() {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        // Get CV preview content
        const cvPreview = document.getElementById('cv-preview');
        
        // Create a temporary div to hold the content
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = cvPreview.innerHTML;
        
        // Apply styles for PDF
        const style = document.createElement('style');
        style.innerHTML = `
            body { font-family: Arial, sans-serif; }
            .cv-preview-header { border-bottom: 2px solid #0ea5e9; padding-bottom: 15px; margin-bottom: 20px; }
            h2 { color: #0ea5e9; font-weight: bold; }
            h3 { color: #0ea5e9; font-weight: bold; margin-bottom: 10px; }
            .text-primary { color: #0ea5e9; }
            .badge { background-color: #e0f2fe; color: #0ea5e9; padding: 4px 8px; border-radius: 12px; font-size: 12px; margin-right: 5px; margin-bottom: 5px; display: inline-block; }
        `;
        tempDiv.appendChild(style);
        
        // Generate PDF
        doc.html(tempDiv, {
            callback: function(doc) {
                doc.save('cv.pdf');
            },
            x: 10,
            y: 10,
            width: 190,
            windowWidth: 650
        });
    });
    
    // Email CV button
    document.getElementById('email-cv').addEventListener('click', function() {
        const email = prompt('Please enter your email address to receive your CV:');
        if (email) {
            alert(`Your CV has been sent to ${email}. In a full implementation, this would send the CV via email.`);
        }
    });
    
    // Print CV button
    document.getElementById('print-cv').addEventListener('click', function() {
        const cvPreview = document.getElementById('cv-preview');
        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <html>
                <head>
                    <title>CV - Print</title>
                    <style>
                        body { font-family: Arial, sans-serif; padding: 20px; }
                        .cv-preview-header { border-bottom: 2px solid #0ea5e9; padding-bottom: 15px; margin-bottom: 20px; }
                        h2 { color: #0ea5e9; font-weight: bold; }
                        h3 { color: #0ea5e9; font-weight: bold; margin-bottom: 10px; }
                        .text-primary { color: #0ea5e9; }
                        .badge { background-color: #e0f2fe; color: #0ea5e9; padding: 4px 8px; border-radius: 12px; font-size: 12px; margin-right: 5px; margin-bottom: 5px; display: inline-block; }
                        @media print {
                            body { padding: 0; }
                        }
                    </style>
                </head>
                <body>
                    ${cvPreview.innerHTML}
                </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        printWindow.print();
        printWindow.close();
    });
    
    // Next step button
    document.getElementById('next-step').addEventListener('click', function() {
        alert('This is a prototype. In the full version, this would navigate to the next step of the CV builder.');
    });
    
    // Back to top button
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.style.display = 'block';
        } else {
            backToTopButton.style.display = 'none';
        }
    });
    
    backToTopButton.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Contact form submission
    document.getElementById('contact-form').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('This is a prototype. In the full version, your message would be sent to our support team.');
        this.reset();
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
});

// Function to update CV preview
function updateCVPreview() {
    const fullName = document.getElementById('fullName').value || 'John Nkosi';
    const email = document.getElementById('email').value || 'john@example.com';
    const phone = document.getElementById('phone').value || '082 123 4567';
    const idNumber = document.getElementById('idNumber').value || '9001011234567';
    const address = document.getElementById('address').value || 'Johannesburg, South Africa';
    const profile = document.getElementById('profile').value || 'A results-driven professional with experience in [Industry]. Strong academic background with skills in [Key Skills].';
    
    const selectedColor = document.querySelector('.color-option.active').getAttribute('data-color');
    const selectedFont = document.querySelector('.font-option.active').getAttribute('data-font');
    const fontSize = document.getElementById('fontSize').value || '14';
    
    let colorClass = 'primary';
    
    // Set color based on selection
    switch(selectedColor) {
        case 'green':
            colorClass = 'success';
            break;
        case 'red':
            colorClass = 'danger';
            break;
        case 'purple':
            colorClass = 'primary'; // Using primary for purple as Bootstrap doesn't have purple
            break;
        case 'gray':
            colorClass = 'secondary';
            break;
        default:
            colorClass = 'primary';
    }
    
    // Set font family based on selection
    let fontFamily = 'Inter';
    switch(selectedFont) {
        case 'merriweather':
            fontFamily = 'Merriweather';
            break;
        case 'arial':
            fontFamily = 'Arial';
            break;
        default:
            fontFamily = 'Inter';
    }
    
    const cvPreview = document.getElementById('cv-preview');
    cvPreview.style.fontFamily = fontFamily;
    cvPreview.style.fontSize = fontSize + 'px';
    
    cvPreview.innerHTML = `
        <div class="cv-preview-header pb-3 mb-3 border-bottom">
            <h2 class="fw-bold text-${colorClass}">${fullName}</h2>
            <div class="d-flex flex-wrap text-muted small">
                <span class="me-3 mb-1"><i class="fas fa-envelope me-1"></i> ${email}</span>
                <span class="me-3 mb-1"><i class="fas fa-phone me-1"></i> ${phone}</span>
                <span class="me-3 mb-1"><i class="fas fa-id-card me-1"></i> ${idNumber}</span>
                <span class="mb-1"><i class="fas fa-map-marker-alt me-1"></i> ${address}</span>
            </div>
        </div>

        <div class="mb-4">
            <h3 class="fw-bold text-${colorClass} mb-2">PROFILE</h3>
            <p class="small">${profile}</p>
        </div>

        <div class="mb-4">
            <h3 class="fw-bold text-${colorClass} mb-2">EDUCATION</h3>
            <div class="mb-2">
                <div class="d-flex justify-content-between mb-1">
                    <span class="fw-semibold small">University of Cape Town</span>
                    <span class="small text-muted">2018 - 2022</span>
                </div>
                <p class="small text-muted">Bachelor of Commerce, Finance</p>
            </div>
            <div class="mb-2">
                <div class="d-flex justify-content-between mb-1">
                    <span class="fw-semibold small">Matric Certificate</span>
                    <span class="small text-muted">2013 - 2017</span>
                </div>
                <p class="small text-muted">St. John's College, Johannesburg</p>
            </div>
        </div>

        <div class="mb-4">
            <h3 class="fw-bold text-${colorClass} mb-2">EXPERIENCE</h3>
            <div class="mb-2">
                <div class="d-flex justify-content-between mb-1">
                    <span class="fw-semibold small">ABC Company</span>
                    <span class="small text-muted">2022 - Present</span>
                </div>
                <p class="small fw-semibold mb-1">Junior Analyst</p>
                <ul class="small text-muted ps-3 mb-0">
                    <li>Analyzed financial data and prepared reports</li>
                    <li>Assisted with budget planning and forecasting</li>
                    <li>Collaborated with cross-functional teams on projects</li>
                </ul>
            </div>
            <div class="mb-2">
                <div class="d-flex justify-content-between mb-1">
                    <span class="fw-semibold small">XYZ Retail</span>
                    <span class="small text-muted">2020 - 2022</span>
                </div>
                <p class="small fw-semibold mb-1">Sales Assistant</p>
                <ul class="small text-muted ps-3 mb-0">
                    <li>Provided customer service and product advice</li>
                    <li>Managed inventory and stock displays</li>
                </ul>
            </div>
        </div>

        <div class="mb-4">
            <h3 class="fw-bold text-${colorClass} mb-2">SKILLS</h3>
            <div class="d-flex flex-wrap">
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Financial Analysis</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Microsoft Excel</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Data Visualization</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Communication</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Problem Solving</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Team Collaboration</span>
            </div>
        </div>

        <div class="mb-4">
            <h3 class="fw-bold text-${colorClass} mb-2">LANGUAGES</h3>
            <div class="d-flex flex-wrap">
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">English (Fluent)</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Afrikaans (Conversational)</span>
                <span class="badge bg-${colorClass} bg-opacity-10 text-${colorClass} rounded-pill px-2 py-1 me-2 mb-2 small">Zulu (Basic)</span>
            </div>
        </div>

        <div>
            <h3 class="fw-bold text-${colorClass} mb-2">REFERENCES</h3>
            <p class="small text-muted">Available upon request</p>
        </div>
    `;
}

// Enhanced Parallax Effect
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.parallax');
    
    parallaxElements.forEach(element => {
        const rate = scrolled * -0.5;
        element.style.transform = `translate3d(0px, ${rate}px, 0px)`;
    });
});