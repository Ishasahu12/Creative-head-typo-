// Sample data for search and autocomplete
const searchData = [
    'JavaScript', 'Python', 'Java', 'C++', 'Ruby', 'Go', 'Rust',
    'TypeScript', 'PHP', 'Swift', 'Kotlin', 'C#', 'HTML', 'CSS'
];

const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
    'France', 'Italy', 'Spain', 'Japan', 'China', 'India', 'Brazil',
    'Mexico', 'Russia', 'South Korea', 'Netherlands', 'Sweden', 'Norway'
];

// Character counter
const bioTextarea = document.getElementById('bio');
const charCount = document.getElementById('charCount');

bioTextarea.addEventListener('input', () => {
    const count = bioTextarea.value.length;
    charCount.textContent = count;
    
    if (count > 180) {
        charCount.style.color = '#dc3545';
    } else if (count > 150) {
        charCount.style.color = '#ffc107';
    } else {
        charCount.style.color = '#667eea';
    }
});

// Email validation
const emailInput = document.getElementById('email');
const emailValidation = document.getElementById('emailValidation');

emailInput.addEventListener('input', () => {
    const email = emailInput.value;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailValidation.textContent = '';
        emailValidation.className = 'validation-message';
    } else if (emailRegex.test(email)) {
        emailValidation.textContent = '✓ Valid email address';
        emailValidation.className = 'validation-message valid';
    } else {
        emailValidation.textContent = '✗ Please enter a valid email';
        emailValidation.className = 'validation-message invalid';
    }
});

// Username validation
const usernameInput = document.getElementById('username');
const usernameValidation = document.getElementById('usernameValidation');

usernameInput.addEventListener('input', () => {
    const username = usernameInput.value;
    const length = username.length;
    
    if (username === '') {
        usernameValidation.textContent = '';
        usernameValidation.className = 'validation-message';
    } else if (length < 3) {
        usernameValidation.textContent = '✗ Too short (minimum 3 characters)';
        usernameValidation.className = 'validation-message invalid';
    } else if (length > 15) {
        usernameValidation.textContent = '✗ Too long (maximum 15 characters)';
        usernameValidation.className = 'validation-message invalid';
    } else if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        usernameValidation.textContent = '✗ Only letters, numbers, and underscores allowed';
        usernameValidation.className = 'validation-message invalid';
    } else {
        usernameValidation.textContent = '✓ Username available';
        usernameValidation.className = 'validation-message valid';
    }
});

// Password strength
const passwordInput = document.getElementById('password');
const strengthBar = document.getElementById('strengthBar');
const passwordValidation = document.getElementById('passwordValidation');

passwordInput.addEventListener('input', () => {
    const password = passwordInput.value;
    let strength = 0;
    
    if (password.length >= 8) strength++;
    if (password.length >= 12) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z0-9]/.test(password)) strength++;
    
    strengthBar.className = 'strength-bar';
    
    if (password === '') {
        passwordValidation.textContent = '';
        strengthBar.className = 'strength-bar';
    } else if (strength <= 2) {
        strengthBar.classList.add('weak');
        passwordValidation.textContent = 'Weak password';
        passwordValidation.className = 'validation-message invalid';
    } else if (strength <= 4) {
        strengthBar.classList.add('medium');
        passwordValidation.textContent = 'Medium strength';
        passwordValidation.className = 'validation-message';
        passwordValidation.style.color = '#ffc107';
    } else {
        strengthBar.classList.add('strong');
        passwordValidation.textContent = '✓ Strong password';
        passwordValidation.className = 'validation-message valid';
    }
});

// Dynamic search
const searchInput = document.getElementById('search');
const searchResults = document.getElementById('searchResults');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    searchResults.innerHTML = '';
    
    if (query === '') return;
    
    const filtered = searchData.filter(item => 
        item.toLowerCase().includes(query)
    );
    
    filtered.forEach(item => {
        const div = document.createElement('div');
        div.className = 'search-item';
        div.textContent = item;
        div.addEventListener('click', () => {
            searchInput.value = item;
            searchResults.innerHTML = '';
        });
        searchResults.appendChild(div);
    });
    
    if (filtered.length === 0) {
        searchResults.innerHTML = '<div class="search-item">No results found</div>';
    }
});

// Tag input
const tagsInput = document.getElementById('tags');
const tagList = document.getElementById('tagList');
const tags = [];

tagsInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && tagsInput.value.trim() !== '') {
        e.preventDefault();
        const tagValue = tagsInput.value.trim();
        
        if (!tags.includes(tagValue)) {
            tags.push(tagValue);
            addTag(tagValue);
        }
        
        tagsInput.value = '';
    }
});

function addTag(text) {
    const tag = document.createElement('div');
    tag.className = 'tag';
    tag.innerHTML = `
        ${text}
        <span class="tag-remove" onclick="removeTag('${text}')">×</span>
    `;
    tagList.appendChild(tag);
}

function removeTag(text) {
    const index = tags.indexOf(text);
    if (index > -1) {
        tags.splice(index, 1);
    }
    renderTags();
}

function renderTags() {
    tagList.innerHTML = '';
    tags.forEach(tag => addTag(tag));
}

// Autocomplete
const countryInput = document.getElementById('country');
const autocompleteList = document.getElementById('autocompleteList');

countryInput.addEventListener('input', () => {
    const query = countryInput.value.toLowerCase();
    autocompleteList.innerHTML = '';
    
    if (query === '') {
        autocompleteList.classList.remove('active');
        return;
    }
    
    const filtered = countries.filter(country => 
        country.toLowerCase().startsWith(query)
    );
    
    if (filtered.length > 0) {
        autocompleteList.classList.add('active');
        filtered.forEach(country => {
            const div = document.createElement('div');
            div.className = 'autocomplete-item';
            div.textContent = country;
            div.addEventListener('click', () => {
                countryInput.value = country;
                autocompleteList.classList.remove('active');
            });
            autocompleteList.appendChild(div);
        });
    } else {
        autocompleteList.classList.remove('active');
    }
});

// Close autocomplete when clicking outside
document.addEventListener('click', (e) => {
    if (!countryInput.contains(e.target)) {
        autocompleteList.classList.remove('active');
    }
});

// Submit button
const submitBtn = document.getElementById('submitBtn');
const successMessage = document.getElementById('successMessage');

submitBtn.addEventListener('click', () => {
    const formData = {
        bio: bioTextarea.value,
        email: emailInput.value,
        username: usernameInput.value,
        password: passwordInput.value,
        search: searchInput.value,
        tags: tags,
        country: countryInput.value
    };
    
    console.log('Form submitted:', formData);
    
    successMessage.textContent = '✓ Form submitted successfully!';
    successMessage.classList.add('show');
    
    setTimeout(() => {
        successMessage.classList.remove('show');
    }, 3000);
});
