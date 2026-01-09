// Search functionality for topics
function searchTopics() {
    // Get the search input value
    const searchInput = document.getElementById('searchBar');
    const filter = searchInput.value.toLowerCase().trim();
    
    // Get all topic cards
    const topicCards = document.querySelectorAll('.topic-card');
    
    // If search is empty, show all cards
    if (filter === '') {
        topicCards.forEach(card => {
            card.classList.remove('hidden');
            // Reset links to default pages
            const link = card.querySelector('a');
            const page = card.getAttribute('data-page');
            if (link && page) {
                link.href = page;
            }
        });
        return;
    }
    
    // Loop through all topic cards
    topicCards.forEach(card => {
        // Get the searchable text (from data-topic attribute)
        const searchableText = card.getAttribute('data-topic').toLowerCase();
        
        // Also search in the card's text content
        const cardText = card.textContent.toLowerCase();
        
        // Check if the search term matches
        if (searchableText.includes(filter) || cardText.includes(filter)) {
            card.classList.remove('hidden');
            
            // Try to find matching section
            const sections = card.getAttribute('data-sections');
            const page = card.getAttribute('data-page');
            const link = card.querySelector('a');
            
            if (sections && page && link) {
                try {
                    const sectionMap = JSON.parse(sections);
                    let foundSection = null;
                    
                    // Find the best matching section
                    for (const [keyword, sectionId] of Object.entries(sectionMap)) {
                        if (filter.includes(keyword) || keyword.includes(filter)) {
                            foundSection = sectionId;
                            break;
                        }
                    }
                    
                    // Update link to include section anchor
                    if (foundSection) {
                        link.href = `${page}#${foundSection}`;
                    } else {
                        link.href = page;
                    }
                } catch (e) {
                    link.href = page;
                }
            }
        } else {
            card.classList.add('hidden');
        }
    });
}

// Add event listener for real-time search
document.addEventListener('DOMContentLoaded', function() {
    const searchBar = document.getElementById('searchBar');
    
    if (searchBar) {
        // Search on input
        searchBar.addEventListener('input', searchTopics);
        
        // Clear search on Escape key
        searchBar.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                searchBar.value = '';
                searchTopics();
            }
        });
    }
});

// Smooth scroll for anchor links
document.addEventListener('DOMContentLoaded', function() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});

// Add animations on scroll
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe topic cards
    const cards = document.querySelectorAll('.topic-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `all 0.5s ease ${index * 0.1}s`;
        observer.observe(card);
    });
});

// Keyboard navigation
document.addEventListener('DOMContentLoaded', function() {
    document.addEventListener('keydown', function(e) {
        // Navigate with arrow keys on topic pages
        if (e.key === 'ArrowLeft') {
            const prevButton = document.querySelector('.nav-btn.prev');
            if (prevButton && !e.target.matches('input')) {
                prevButton.click();
            }
        } else if (e.key === 'ArrowRight') {
            const nextButton = document.querySelector('.nav-btn.next');
            if (nextButton && !e.target.matches('input')) {
                nextButton.click();
            }
        }
        
        // Focus search bar with Ctrl/Cmd + K
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            const searchBar = document.getElementById('searchBar');
            if (searchBar) {
                searchBar.focus();
            }
        }
    });
});

// Add copy button to code blocks
document.addEventListener('DOMContentLoaded', function() {
    const codeBlocks = document.querySelectorAll('code');
    
    codeBlocks.forEach(codeBlock => {
        // Create wrapper
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        
        // Create copy button
        const copyButton = document.createElement('button');
        copyButton.textContent = '📋 Copy';
        copyButton.style.position = 'absolute';
        copyButton.style.top = '10px';
        copyButton.style.right = '10px';
        copyButton.style.padding = '5px 10px';
        copyButton.style.background = 'rgba(255, 255, 255, 0.2)';
        copyButton.style.color = 'white';
        copyButton.style.border = '1px solid rgba(255, 255, 255, 0.3)';
        copyButton.style.borderRadius = '4px';
        copyButton.style.cursor = 'pointer';
        copyButton.style.fontSize = '0.85em';
        copyButton.style.transition = 'all 0.3s ease';
        
        copyButton.addEventListener('mouseenter', function() {
            this.style.background = 'rgba(255, 255, 255, 0.3)';
        });
        
        copyButton.addEventListener('mouseleave', function() {
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        });
        
        copyButton.addEventListener('click', function() {
            const textToCopy = codeBlock.textContent;
            
            navigator.clipboard.writeText(textToCopy).then(() => {
                copyButton.textContent = '✅ Copied!';
                setTimeout(() => {
                    copyButton.textContent = '📋 Copy';
                }, 2000);
            }).catch(() => {
                copyButton.textContent = '❌ Failed';
                setTimeout(() => {
                    copyButton.textContent = '📋 Copy';
                }, 2000);
            });
        });
        
        // Wrap code block
        codeBlock.parentNode.insertBefore(wrapper, codeBlock);
        wrapper.appendChild(codeBlock);
        wrapper.appendChild(copyButton);
    });
});

// Add reading progress bar for topic pages
document.addEventListener('DOMContentLoaded', function() {
    const topicContent = document.querySelector('.topic-content');
    
    if (topicContent) {
        // Create progress bar
        const progressBar = document.createElement('div');
        progressBar.style.position = 'fixed';
        progressBar.style.top = '0';
        progressBar.style.left = '0';
        progressBar.style.width = '0%';
        progressBar.style.height = '4px';
        progressBar.style.background = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
        progressBar.style.zIndex = '9999';
        progressBar.style.transition = 'width 0.1s ease';
        document.body.appendChild(progressBar);
        
        // Update progress on scroll
        window.addEventListener('scroll', function() {
            const windowHeight = window.innerHeight;
            const documentHeight = document.documentElement.scrollHeight;
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
            progressBar.style.width = Math.min(scrollPercentage, 100) + '%';
        });
    }
});

// Print functionality
function printPage() {
    window.print();
}

// Dark mode toggle
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    
    // Update button icon
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.textContent = isDark ? '☀️' : '🌙';
        themeBtn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
}

// Load theme preference on page load
document.addEventListener('DOMContentLoaded', function() {
    const isDark = localStorage.getItem('darkMode') === 'true';
    
    if (isDark) {
        document.body.classList.add('dark-mode');
    }
    
    // Update button icon based on current theme
    const themeBtn = document.getElementById('themeToggle');
    if (themeBtn) {
        themeBtn.textContent = isDark ? '☀️' : '🌙';
        themeBtn.title = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    }
});

// Collapsible sections functionality
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section[id]');
    
    sections.forEach(section => {
        // Skip if already processed or no h3 heading
        if (section.classList.contains('collapsible-section')) return;
        
        const heading = section.querySelector('h3');
        if (!heading) return;
        
        // Create section header
        const header = document.createElement('div');
        header.className = 'section-header';
        header.innerHTML = `
            <h3>${heading.textContent}</h3>
            <span class="collapse-icon">▼</span>
        `;
        
        // Create section content
        const content = document.createElement('div');
        content.className = 'section-content';
        
        // Move all content after h3 into section-content
        const children = Array.from(section.children);
        children.forEach(child => {
            if (child !== heading) {
                content.appendChild(child);
            }
        });
        
        // Add collapsible class to section
        section.classList.add('collapsible-section');
        
        // Clear section and add new structure
        section.innerHTML = '';
        section.appendChild(header);
        section.appendChild(content);
        
        // Add click event
        header.addEventListener('click', function() {
            this.classList.toggle('active');
            content.classList.toggle('active');
        });
    });
});

// Expand/Collapse All functionality
function toggleAllSections() {
    const headers = document.querySelectorAll('.section-header');
    const contents = document.querySelectorAll('.section-content');
    
    // Check if any section is collapsed
    const anyCollapsed = Array.from(contents).some(content => !content.classList.contains('active'));
    
    // If any collapsed, expand all; otherwise collapse all
    headers.forEach((header, index) => {
        if (anyCollapsed) {
            header.classList.add('active');
            contents[index].classList.add('active');
        } else {
            header.classList.remove('active');
            contents[index].classList.remove('active');
        }
    });
    
    // Update button icon
    const btn = document.getElementById('expandCollapseBtn');
    if (btn) {
        btn.textContent = anyCollapsed ? '▲' : '▼';
        btn.title = anyCollapsed ? 'Collapse All' : 'Expand All';
    }
}

// Auto-expand section if URL has hash
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.hash) {
        setTimeout(() => {
            const targetId = window.location.hash.substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                const header = targetSection.querySelector('.section-header');
                const content = targetSection.querySelector('.section-content');
                
                if (header && content) {
                    header.classList.add('active');
                    content.classList.add('active');
                    
                    // Scroll to section
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        }, 100);
    }
});
