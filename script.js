// App State
let currentUser = null;
let supabase = null;
//const SUPABASE_URL = 'https://wuiovohafanylvhgnjcd.supabase.co';
//const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind1aW92b2hhZmFueWx2aGduamNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQzMzIxMDIsImV4cCI6MjA2OTkwODEwMn0.XO5QRbPQeKpWKgkyhlYsPe_eYLOvTdt9IuWwiSOORFk';
//const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); // <-- Yeh line ab variable ko seedhe initialize kar rahi hai.
let editingEntryId = null;

// DOM Elements
const loginSection = document.getElementById('loginSection');
const signupSection = document.getElementById('signupSection');
const forgotPasswordSection = document.getElementById('forgotPasswordSection');
const dashboardSection = document.getElementById('dashboardSection');
const newEntrySection = document.getElementById('newEntrySection');
const viewEntriesSection = document.getElementById('viewEntriesSection');
const logoutBtn = document.getElementById('logoutBtn');
const successPopup = document.getElementById('successPopup');
const newEntryForm = document.getElementById('newEntryForm');
const newEntryTitle = document.querySelector('#newEntrySection h2');
const newEntrySubtitle = document.querySelector('#newEntrySection p');
const newEntrySaveBtn = document.querySelector('#newEntryForm button[type="submit"]');

// Filter Elements
const yearFilter = document.getElementById('yearFilter');
const monthFilter = document.getElementById('monthFilter');
const tithiFilter = document.getElementById('tithiFilter');
const dateFilter = document.getElementById('dateFilter');
const itemTypeFilter = document.getElementById('itemTypeFilter');
const itemNameFilter = document.getElementById('itemNameFilter');
const villageCityFilter = document.getElementById('villageCityFilter');
const entriesTableBody = document.getElementById('entriesTableBody');
const customerNameFilter = document.getElementById('customerNameFilter');

// New Entry Dropdown Elements
const newEntryName = document.getElementById('newEntryName');
const newEntryFatherName = document.getElementById('newEntryFatherName');
const newEntryVillageCity = document.getElementById('newEntryVillageCity');
const newEntryMobile = document.getElementById('newEntryMobile');
const newEntryYear = document.getElementById('newEntryYear');
const newEntryMonth = document.getElementById('newEntryMonth');
const newEntryTithi = document.getElementById('newEntryTithi');
const newEntryDate = document.getElementById('newEntryDate');

// New dynamic item form elements
const itemDetailsContainer = document.getElementById('itemDetailsContainer');
const addItemBtn = document.getElementById('addItemBtn');

// Dashboard summary elements
const goldCountElement = document.querySelector('.gold-gradient p:last-child');
const silverCountElement = document.querySelector('.silver-gradient p:last-child');

// Data for dropdowns
const years = Array.from({ length: 61 }, (_, i) => 1420 + i);
const months = ['चैत्र', 'बैसाख', 'जेठ', 'अषाढ़', 'सावन', 'भादो', 'आश्विन', 'कार्तिक', 'अगहन', 'पौष', 'माघ', 'फाल्गुन'];
const dates = Array.from({ length: 15 }, (_, i) => i + 1);

// Fake Entries for demonstration
const fakeEntries = [
    {
        id: '1',
        name: 'अंजलि शर्मा',
        father_name: 'राजेश शर्मा',
        village_city: 'जयपुर',
        mobile: '9876543210',
        entry_date: '2025 चैत्र बदी 5',
        items: [
            { item_type: 'gold', item_name: 'सोने की चैन', weight: 12.5, amount: 65000 },
            { item_type: 'gold', item_name: 'अंगूठी', weight: 3.2, amount: 20000 },
        ]
    },
    {
        id: '2',
        name: 'विजय सिंह',
        father_name: 'सुरेश सिंह',
        village_city: 'जोधपुर',
        mobile: '9123456789',
        entry_date: '2025 कार्तिक सुदी 10',
        items: [
            { item_type: 'silver', item_name: 'पायल', weight: 150.0, amount: 15000 },
        ]
    },
    {
        id: '3',
        name: 'कविता गुप्ता',
        father_name: 'मोहन गुप्ता',
        village_city: 'अलवर',
        mobile: '8877665544',
        entry_date: '2025 पौष बदी 2',
        items: [
            { item_type: 'gold', item_name: 'हार', weight: 30.0, amount: 180000 },
            { item_type: 'silver', item_name: 'सिक्का', weight: 100.0, amount: 10000 },
            { item_type: 'silver', item_name: 'मूर्ति', weight: 25.0, amount: 2500 },
        ]
    },
    {
        id: '4',
        name: 'राहुल मीणा',
        father_name: 'जगदीश मीणा',
        village_city: 'सीकर',
        mobile: '7788990011',
        entry_date: '2024 फाल्गुन सुदी 14',
        items: [
            { item_type: 'silver', item_name: 'अंगूठी', weight: 18.0, amount: 1800 },
        ]
    }
];

// Populate dropdowns function
function populateDropdown(selectElement, options) {
    selectElement.innerHTML = `<option value="">All</option>`;
    options.forEach(option => {
        const opt = document.createElement('option');
        opt.value = opt.textContent = option;
        selectElement.appendChild(opt);
    });
}

function populateNewEntryDropdowns() {
    newEntryYear.innerHTML = `<option value="">Select Year</option>`;
    years.forEach(year => {
        const opt = document.createElement('option');
        opt.value = opt.textContent = year;
        newEntryYear.appendChild(opt);
    });
    newEntryMonth.innerHTML = `<option value="">Select Month</option>`;
    months.forEach(month => {
        const opt = document.createElement('option');
        opt.value = opt.textContent = month;
        newEntryMonth.appendChild(opt);
    });
    newEntryTithi.innerHTML = `<option value="">Select</option><option value="बदी">बदी</option><option value="सुदी">सुदी</option>`;
    newEntryDate.innerHTML = `<option value="">Select Date</option>`;
    dates.forEach(date => {
        const opt = document.createElement('option');
        opt.value = opt.textContent = date;
        newEntryDate.appendChild(opt);
    });
}
populateNewEntryDropdowns();

function populateFilterDropdowns() {
    populateDropdown(yearFilter, years);
    populateDropdown(monthFilter, months);
    populateDropdown(dateFilter, dates);
}
populateFilterDropdowns();

// Navigation Functions
function showSection(section) {
    [loginSection, signupSection, forgotPasswordSection, dashboardSection, newEntrySection, viewEntriesSection].forEach(s => s.classList.add('hidden'));
    section.classList.remove('hidden');
}

function showDashboard() {
    showSection(dashboardSection);
    logoutBtn.classList.remove('hidden');
    // Update dashboard counts from fake entries
    const goldItems = fakeEntries.flatMap(entry => entry.items).filter(item => item.item_type === 'gold');
    const silverItems = fakeEntries.flatMap(entry => entry.items).filter(item => item.item_type === 'silver');
    goldCountElement.textContent = goldItems.length;
    silverCountElement.textContent = silverItems.length;
}

function showLogin() {
    showSection(loginSection);
    logoutBtn.classList.add('hidden');
    currentUser = null;
}

function showSignup() {
    showSection(signupSection);
}

function showForgotPassword() {
    showSection(forgotPasswordSection);
}

function showNewEntry() {
    editingEntryId = null;
    newEntryTitle.textContent = "New Entry";
    newEntrySubtitle.textContent = "Add new jewelry record";
    newEntrySaveBtn.innerHTML = '<i class="fas fa-save mr-2"></i>Save Entry';
    newEntryForm.reset();
    itemDetailsContainer.innerHTML = ''; // Clear items when opening new entry form
    addItemForm(); // Add the first item form
    showSection(newEntrySection);
}

async function showViewEntries() {
    showSection(viewEntriesSection);
    // Use fake entries for now
    const entries = await fetchEntries();
    renderTable(entries);
}

function showSuccessPopup() {
    successPopup.classList.remove('hidden');
}

function hideSuccessPopup() {
    successPopup.classList.add('hidden');
}

// Supabase Functions (stubbed for now)
async function fetchEntries() {
    // This will be replaced with Supabase call later.
    // For now, we return the fake entries.
    return Promise.resolve(fakeEntries);
}

async function deleteEntry(entryId) {
    if (confirm('Kya aap is entry ko delete karna chahte hain?')) {
        // TODO: Add Supabase delete logic here
        console.log(`Deleting entry with ID: ${entryId}`);
        alert('Entry delete nahi ho paayi. Supabase integration pending.');
    }
}

async function editEntry(entryId) {
    // TODO: Add Supabase fetch for single entry logic here
    console.log(`Editing entry with ID: ${entryId}`);
    alert('Entry edit karne ka functionality abhi pending hai. Supabase integration ke baad kaam karega.');
}

// Function to add a new item form dynamically
function addItemForm(item = {}) {
    const itemForm = document.createElement('div');
    itemForm.classList.add('item-form', 'space-y-4', 'p-4', 'bg-white', 'rounded-xl', 'relative');

    itemForm.innerHTML = `
        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Item Type</label>
            <select class="w-full px-3 py-2 rounded-lg input-field item-type">
                <option value="">Select type</option>
                <option value="gold">Gold</option>
                <option value="silver">Silver</option>
            </select>
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input type="text" class="w-full px-3 py-2 rounded-lg input-field item-name" placeholder="e.g., Chain, Ring, Payal">
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Weight (grams)</label>
            <input type="number" step="0.01" class="w-full px-3 py-2 rounded-lg input-field item-weight" placeholder="0.00">
        </div>

        <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Amount Given</label>
            <input type="number" class="w-full px-3 py-2 rounded-lg input-field item-amount" placeholder="Amount">
        </div>

        <button type="button" class="absolute top-2 right-2 text-red-500 hover:text-red-700 remove-item-btn">
            <i class="fas fa-times-circle"></i>
        </button>
    `;

    if (Object.keys(item).length > 0) {
        itemForm.querySelector('.item-type').value = item.item_type;
        itemForm.querySelector('.item-name').value = item.item_name;
        itemForm.querySelector('.item-weight').value = item.weight;
        itemForm.querySelector('.item-amount').value = item.amount;
    }

    itemDetailsContainer.appendChild(itemForm);

    itemForm.querySelector('.remove-item-btn').addEventListener('click', function() {
        itemForm.remove();
    });
}

// Table rendering function
function renderTable(entries) {
    entriesTableBody.innerHTML = '';
    entries.forEach(entry => {
        // Create an array to hold all item details
        const itemDetailsHtml = entry.items.map(item => `
            <div class="flex items-center mb-1">
                <span class="inline-block w-3 h-3 rounded-full ${item.item_type}-gradient mr-2"></span>
                <div>
                    <p class="font-medium">${item.item_name}</p>
                    <p class="text-xs text-gray-600">${item.weight}g</p>
                </div>
            </div>
        `).join('');
        
        const row = document.createElement('tr');
        row.classList.add('table-row', 'transition-all', 'border-b');
        
        // Use the first item's amount and entry date as an example
        const firstItem = entry.items.length > 0 ? entry.items[0] : {};
        
        row.innerHTML = `
            <td class="p-3">
                <div>
                    <p class="font-medium text-gray-800">${entry.name}</p>
                    <p class="text-xs text-gray-600">${entry.village_city}</p>
                    <p class="text-xs text-gray-600">${entry.mobile}</p>
                </div>
            </td>
            <td class="p-3">
                ${itemDetailsHtml}
            </td>
            <td class="p-3">
                <p class="font-medium text-green-600">₹${firstItem.amount}</p>
                <p class="text-xs text-gray-600">${entry.entry_date}</p>
            </td>
            <td class="p-3">
                <div class="flex space-x-2">
                    <button onclick="editEntry('${entry.id}')" class="text-blue-500 hover:text-blue-700 transition-colors">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button onclick="deleteEntry('${entry.id}')" class="text-red-500 hover:text-red-700 transition-colors">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </div>
            </td>
        `;
        entriesTableBody.appendChild(row);
    });
}

// Filter Table function (now works with multi-item structure)
async function filterTable() {
    const selectedYear = yearFilter.value;
    const selectedMonth = monthFilter.value;
    const selectedTithi = tithiFilter.value;
    const selectedDate = dateFilter.value;
    const selectedItemType = itemTypeFilter.value;
    const itemNameText = itemNameFilter.value.toLowerCase();
    const villageCityText = villageCityFilter.value.toLowerCase();
    const customerNameText = customerNameFilter.value.toLowerCase();

    let filteredEntries = fakeEntries.filter(entry => {
        let shouldShow = true;

        const entryDateParts = entry.entry_date.split(' ');
        const rowYear = entryDateParts[0];
        const rowMonth = entryDateParts[1];
        const rowTithi = entryDateParts[2];
        const rowDate = entryDateParts[3];

        if (selectedYear && selectedYear !== rowYear) { shouldShow = false; }
        if (selectedMonth && selectedMonth !== rowMonth) { shouldShow = false; }
        if (selectedTithi && selectedTithi !== rowTithi) { shouldShow = false; }
        if (selectedDate && selectedDate !== rowDate) { shouldShow = false; }
        if (villageCityText && !entry.village_city.toLowerCase().includes(villageCityText)) { shouldShow = false; }
        if (customerNameText && !entry.name.toLowerCase().includes(customerNameText)) { shouldShow = false; }

        if (itemNameText || selectedItemType) {
            const itemsMatch = entry.items.some(item => {
                const itemTypeMatch = selectedItemType ? item.item_type === selectedItemType : true;
                const itemNameMatch = itemNameText ? item.item_name.toLowerCase().includes(itemNameText) : true;
                return itemTypeMatch && itemNameMatch;
            });
            if (!itemsMatch) { shouldShow = false; }
        }

        return shouldShow;
    });

    renderTable(filteredEntries);
}

// Event Listeners for all filters
yearFilter.addEventListener('change', filterTable);
monthFilter.addEventListener('change', filterTable);
tithiFilter.addEventListener('change', filterTable);
dateFilter.addEventListener('change', filterTable);
itemTypeFilter.addEventListener('change', filterTable);
itemNameFilter.addEventListener('input', filterTable);
villageCityFilter.addEventListener('input', filterTable);
customerNameFilter.addEventListener('input', filterTable); // New listener for customer name
addItemBtn.addEventListener('click', addItemForm);

// Event Listeners for forms and navigation
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (email.trim() && password.trim()) {
        currentUser = { email };
        showDashboard();
        document.getElementById('loginForm').reset();
    }
});

// New Event Listeners for auth navigation
document.getElementById('signupLink').addEventListener('click', (e) => {
    e.preventDefault();
    showSignup();
});

document.getElementById('backToLoginFromSignup').addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
});

document.getElementById('forgotPasswordLink').addEventListener('click', (e) => {
    e.preventDefault();
    showForgotPassword();
});

document.getElementById('backToLoginFromForgot').addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
});

// New Event Listeners for auth forms
document.getElementById('signupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    const errorMessage = document.getElementById('passwordMismatchError');

    if (password !== confirmPassword) {
        errorMessage.classList.remove('hidden');
        return;
    } else {
        errorMessage.classList.add('hidden');
    }

    // TODO: Add Supabase sign-up logic here
    console.log('Sign Up attempted with:', email, password);
    alert('Sign Up successful! (Supabase integration pending)');
    showLogin();
});

document.getElementById('forgotPasswordForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('forgotPasswordEmail').value;

    // TODO: Add Supabase forgot password logic here
    console.log('Forgot Password request for:', email);
    alert(`A password reset link has been sent to ${email}. (Supabase integration pending)`);
    showLogin();
});


document.getElementById('logoutBtn').addEventListener('click', function() { showLogin(); });
document.getElementById('newEntryBtn').addEventListener('click', function() { showNewEntry(); });
document.getElementById('viewEntriesBtn').addEventListener('click', function() { showViewEntries(); });
document.getElementById('backFromNewEntry').addEventListener('click', function() { showDashboard(); });
document.getElementById('backFromViewEntries').addEventListener('click', function() { showDashboard(); });

newEntryForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    // Get all items from dynamic forms
    const itemForms = itemDetailsContainer.querySelectorAll('.item-form');
    const items = [];
    itemForms.forEach(form => {
        const item = {
            item_type: form.querySelector('.item-type').value,
            item_name: form.querySelector('.item-name').value,
            weight: form.querySelector('.item-weight').value,
            amount: form.querySelector('.item-amount').value,
        };
        items.push(item);
    });

    // Main entry data
    const newEntryData = {
        name: newEntryName.value,
        father_name: newEntryFatherName.value,
        village_city: newEntryVillageCity.value,
        mobile: newEntryMobile.value,
        entry_date: `${newEntryYear.value} ${newEntryMonth.value} ${newEntryTithi.value} ${newEntryDate.value}`,
        items: items
    };

    if (editingEntryId) {
        // TODO: Add Supabase update logic here
        console.log('Updating entry with ID:', editingEntryId, newEntryData);
        alert('Data update nahi ho paaya. Supabase integration pending.');
    } else {
        // TODO: Add Supabase insert logic here
        console.log('Nayi entry save ho gayi:', newEntryData);
        showSuccessPopup();
        newEntryForm.reset();
    }
});

document.getElementById('closePopup').addEventListener('click', function() {
    hideSuccessPopup();
    showDashboard();
});

successPopup.addEventListener('click', function(e) {
    if (e.target === successPopup) {
        hideSuccessPopup();
        showDashboard();
    }
});

// Initialize app
showLogin();