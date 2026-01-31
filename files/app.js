// Firebase configuration
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword,
    onAuthStateChanged,
    signOut
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js';
import { 
    getFirestore, 
    collection, 
    addDoc, 
    query, 
    orderBy, 
    onSnapshot,
    where,
    doc,
    updateDoc,
    getDoc,
    getDocs,
    serverTimestamp
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';
import { 
    getStorage, 
    ref, 
    uploadBytes, 
    getDownloadURL 
} from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js';

// Firebase configuration - REPLACE WITH YOUR ACTUAL FIREBASE CONFIG
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT_ID.appspot.com",
    messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Global state
let currentUser = null;
let currentFilter = 'all';
let currentCategory = 'all';
let allPosts = [];

// DOM Elements
const authContainer = document.getElementById('authContainer');
const appContainer = document.getElementById('appContainer');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const authTabs = document.querySelectorAll('.auth-tab');
const newPostBtn = document.getElementById('newPostBtn');
const newPostModal = document.getElementById('newPostModal');
const newPostForm = document.getElementById('newPostForm');
const profileBtn = document.getElementById('profileBtn');
const profileModal = document.getElementById('profileModal');
const contactModal = document.getElementById('contactModal');
const themeToggle = document.getElementById('themeToggle');
const feed = document.getElementById('feed');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryFilter = document.getElementById('categoryFilter');
const itemImage = document.getElementById('itemImage');
const imagePreview = document.getElementById('imagePreview');
const loadingIndicator = document.getElementById('loadingIndicator');

// Initialize app
function init() {
    setupAuthListeners();
    setupEventListeners();
    loadTheme();
    checkAuth();
}

// Auth state observer
function checkAuth() {
    onAuthStateChanged(auth, (user) => {
        if (user) {
            // Verify email domain
            if (!user.email.endsWith('@srmap.edu.in')) {
                showToast('Only @srmap.edu.in emails are allowed', 'error');
                signOut(auth);
                return;
            }
            currentUser = user;
            showApp();
            loadUserProfile();
            loadPosts();
        } else {
            currentUser = null;
            showAuth();
        }
    });
}

// Show auth screen
function showAuth() {
    authContainer.classList.remove('hidden');
    appContainer.classList.add('hidden');
}

// Show app screen
function showApp() {
    authContainer.classList.add('hidden');
    appContainer.classList.remove('hidden');
}

// Setup auth listeners
function setupAuthListeners() {
    // Tab switching
    authTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            authTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            if (tab.dataset.tab === 'login') {
                loginForm.classList.remove('hidden');
                signupForm.classList.add('hidden');
            } else {
                loginForm.classList.add('hidden');
                signupForm.classList.remove('hidden');
            }
        });
    });

    // Login form
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        if (!email.endsWith('@srmap.edu.in')) {
            showToast('Only @srmap.edu.in emails are allowed', 'error');
            return;
        }

        try {
            await signInWithEmailAndPassword(auth, email, password);
            showToast('Login successful!', 'success');
        } catch (error) {
            console.error('Login error:', error);
            showToast(error.message, 'error');
        }
    });

    // Signup form
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('signupName').value;
        const email = document.getElementById('signupEmail').value;
        const password = document.getElementById('signupPassword').value;
        const department = document.getElementById('signupDepartment').value;

        if (!email.endsWith('@srmap.edu.in')) {
            showToast('Only @srmap.edu.in emails are allowed', 'error');
            return;
        }

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            
            // Create user profile in Firestore
            await addDoc(collection(db, 'users'), {
                uid: userCredential.user.uid,
                name: name,
                email: email,
                department: department,
                createdAt: serverTimestamp()
            });

            showToast('Account created successfully!', 'success');
        } catch (error) {
            console.error('Signup error:', error);
            showToast(error.message, 'error');
        }
    });
}

// Setup event listeners
function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // New post modal
    newPostBtn.addEventListener('click', () => {
        openModal(newPostModal);
    });

    // Profile modal
    profileBtn.addEventListener('click', () => {
        openModal(profileModal);
    });

    // Close modals
    document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
        el.addEventListener('click', (e) => {
            if (e.target === el) {
                closeAllModals();
            }
        });
    });

    // Logout
    document.getElementById('logoutBtn').addEventListener('click', async () => {
        try {
            await signOut(auth);
            showToast('Logged out successfully', 'success');
            closeAllModals();
        } catch (error) {
            console.error('Logout error:', error);
            showToast('Error logging out', 'error');
        }
    });

    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterPosts();
        });
    });

    // Category filter
    categoryFilter.addEventListener('change', () => {
        currentCategory = categoryFilter.value;
        filterPosts();
    });

    // Image preview
    itemImage.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="Preview">`;
                imagePreview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
        }
    });

    // New post form
    newPostForm.addEventListener('submit', handleNewPost);
}

// Load theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
}

// Load user profile
async function loadUserProfile() {
    try {
        const q = query(collection(db, 'users'), where('uid', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
            const userData = querySnapshot.docs[0].data();
            const profileDetails = document.getElementById('profileDetails');
            profileDetails.innerHTML = `
                <h3>${userData.name}</h3>
                <p>${userData.email}</p>
                ${userData.department ? `<p>${userData.department}</p>` : ''}
            `;

            // Load user stats
            loadUserStats();
        }
    } catch (error) {
        console.error('Error loading profile:', error);
    }
}

// Load user stats
async function loadUserStats() {
    try {
        const q = query(collection(db, 'posts'), where('userId', '==', currentUser.uid));
        const querySnapshot = await getDocs(q);
        
        document.getElementById('userPostsCount').textContent = querySnapshot.size;
        
        // Count matches (claimed posts)
        let matchCount = 0;
        querySnapshot.forEach(doc => {
            if (doc.data().claimedBy) {
                matchCount++;
            }
        });
        document.getElementById('userMatchesCount').textContent = matchCount;
    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

// Load posts
function loadPosts() {
    loadingIndicator.classList.remove('hidden');
    
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'));
    
    onSnapshot(q, (querySnapshot) => {
        allPosts = [];
        querySnapshot.forEach((doc) => {
            allPosts.push({
                id: doc.id,
                ...doc.data()
            });
        });
        
        filterPosts();
        loadingIndicator.classList.add('hidden');
    }, (error) => {
        console.error('Error loading posts:', error);
        loadingIndicator.classList.add('hidden');
        showToast('Error loading posts', 'error');
    });
}

// Filter posts
function filterPosts() {
    let filtered = [...allPosts];
    
    // Filter by type
    if (currentFilter !== 'all') {
        filtered = filtered.filter(post => post.type === currentFilter);
    }
    
    // Filter by category
    if (currentCategory !== 'all') {
        filtered = filtered.filter(post => post.category === currentCategory);
    }
    
    renderPosts(filtered);
}

// Render posts
function renderPosts(posts) {
    if (posts.length === 0) {
        feed.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                    <path d="M8 12h8M12 8v8" stroke="currentColor" stroke-width="2"/>
                </svg>
                <h3>No items found</h3>
                <p>Be the first to post a lost or found item!</p>
            </div>
        `;
        return;
    }
    
    feed.innerHTML = posts.map(post => createPostCard(post)).join('');
    
    // Add claim button listeners
    document.querySelectorAll('.btn-claim').forEach(btn => {
        btn.addEventListener('click', () => handleClaim(btn.dataset.postId));
    });
}

// Create post card
function createPostCard(post) {
    const date = post.createdAt ? new Date(post.createdAt.toDate()) : new Date();
    const timeAgo = getTimeAgo(date);
    
    const categoryName = getCategoryName(post.category);
    
    return `
        <div class="post-card">
            <div class="post-header">
                <div class="post-user">
                    <div class="post-avatar">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="2"/>
                            <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </div>
                    <div class="post-info">
                        <h3>Anonymous</h3>
                        <span class="post-time">${timeAgo}</span>
                    </div>
                </div>
                <span class="post-badge badge-${post.type}">${post.type}</span>
            </div>
            
            <img src="${post.imageUrl}" alt="${post.itemName}" class="post-image">
            
            <div class="post-content">
                <h2 class="post-title">${post.itemName}</h2>
                <p class="post-description">${post.description}</p>
                
                <span class="post-category">${categoryName}</span>
                
                <div class="post-details">
                    <div class="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" stroke-width="2"/>
                            <circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <div>
                            <span class="detail-label">Location:</span>
                            <span class="detail-value">${post.place}</span>
                        </div>
                    </div>
                    <div class="detail-item">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <polyline points="12 6 12 12 16 14" stroke="currentColor" stroke-width="2"/>
                        </svg>
                        <div>
                            <span class="detail-label">Date:</span>
                            <span class="detail-value">${post.date} ${post.time}</span>
                        </div>
                    </div>
                </div>
                
                <div class="post-actions">
                    ${post.userId !== currentUser.uid && !post.claimedBy ? `
                        <button class="btn-claim" data-post-id="${post.id}">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" stroke-width="2"/>
                            </svg>
                            This is my item
                        </button>
                    ` : post.claimedBy === currentUser.uid ? `
                        <button class="btn-claim" disabled style="opacity: 0.6; cursor: not-allowed;">
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <polyline points="20 6 9 17 4 12" stroke="currentColor" stroke-width="2"/>
                            </svg>
                            Claimed by you
                        </button>
                    ` : ''}
                    <button class="btn-report">
                        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/>
                            <line x1="12" y1="8" x2="12" y2="12" stroke="currentColor" stroke-width="2"/>
                            <line x1="12" y1="16" x2="12.01" y2="16" stroke="currentColor" stroke-width="2"/>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Handle new post
async function handleNewPost(e) {
    e.preventDefault();
    
    const file = itemImage.files[0];
    if (!file) {
        showToast('Please select an image', 'error');
        return;
    }
    
    const postType = document.querySelector('input[name="postType"]:checked').value;
    const itemName = document.getElementById('itemName').value;
    const category = document.getElementById('itemCategory').value;
    const description = document.getElementById('itemDescription').value;
    const date = document.getElementById('itemDate').value;
    const time = document.getElementById('itemTime').value;
    const place = document.getElementById('itemPlace').value;
    
    try {
        loadingIndicator.classList.remove('hidden');
        
        // Upload image
        const storageRef = ref(storage, `posts/${Date.now()}_${file.name}`);
        await uploadBytes(storageRef, file);
        const imageUrl = await getDownloadURL(storageRef);
        
        // Create post
        await addDoc(collection(db, 'posts'), {
            userId: currentUser.uid,
            userEmail: currentUser.email,
            type: postType,
            itemName: itemName,
            category: category,
            description: description,
            date: date,
            time: time,
            place: place,
            imageUrl: imageUrl,
            createdAt: serverTimestamp(),
            claimedBy: null
        });
        
        showToast('Post created successfully!', 'success');
        closeAllModals();
        newPostForm.reset();
        imagePreview.classList.add('hidden');
        loadingIndicator.classList.add('hidden');
    } catch (error) {
        console.error('Error creating post:', error);
        showToast('Error creating post', 'error');
        loadingIndicator.classList.add('hidden');
    }
}

// Handle claim
async function handleClaim(postId) {
    try {
        const postRef = doc(db, 'posts', postId);
        const postDoc = await getDoc(postRef);
        
        if (!postDoc.exists()) {
            showToast('Post not found', 'error');
            return;
        }
        
        const postData = postDoc.data();
        
        // Update post with claim
        await updateDoc(postRef, {
            claimedBy: currentUser.uid,
            claimedAt: serverTimestamp()
        });
        
        // Show contact modal
        document.getElementById('contactEmail').textContent = postData.userEmail;
        document.getElementById('contactEmailLink').href = `mailto:${postData.userEmail}?subject=Regarding ${postData.itemName}`;
        
        openModal(contactModal);
        showToast('You can now contact the owner!', 'success');
    } catch (error) {
        console.error('Error claiming item:', error);
        showToast('Error claiming item', 'error');
    }
}

// Modal functions
function openModal(modal) {
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.add('hidden');
    });
    document.body.style.overflow = '';
}

// Utility functions
function showToast(message, type = 'info') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function getTimeAgo(date) {
    const seconds = Math.floor((new Date() - date) / 1000);
    
    let interval = Math.floor(seconds / 31536000);
    if (interval > 1) return interval + ' years ago';
    if (interval === 1) return '1 year ago';
    
    interval = Math.floor(seconds / 2592000);
    if (interval > 1) return interval + ' months ago';
    if (interval === 1) return '1 month ago';
    
    interval = Math.floor(seconds / 86400);
    if (interval > 1) return interval + ' days ago';
    if (interval === 1) return '1 day ago';
    
    interval = Math.floor(seconds / 3600);
    if (interval > 1) return interval + ' hours ago';
    if (interval === 1) return '1 hour ago';
    
    interval = Math.floor(seconds / 60);
    if (interval > 1) return interval + ' minutes ago';
    if (interval === 1) return '1 minute ago';
    
    return 'Just now';
}

function getCategoryName(category) {
    const categories = {
        'id_card': 'ID Card',
        'mobile': 'Mobile',
        'wallet': 'Wallet',
        'keys': 'Keys',
        'books': 'Books',
        'laptop': 'Laptop/Electronics',
        'accessories': 'Accessories',
        'other': 'Other'
    };
    return categories[category] || category;
}

// Initialize app
init();
