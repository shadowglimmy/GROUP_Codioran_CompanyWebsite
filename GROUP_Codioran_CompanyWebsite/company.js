function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

function showMessage(element, text, isOk) {
    element.textContent = text;
    element.className = isOk ? "workingMessage" : "errorMessage";
}

const registerForm = document.getElementById("registerForm");
const registerNotif = document.getElementById("registerNotif");
if (registerForm) {
registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

const name = document.getElementById("registerName").value.trim();
const email = document.getElementById("registerEmail").value.trim();
const password = document.getElementById("registerPass").value;
const confirm = document.getElementById("registerConfirm").value;

    const users = getUsers();
    const emailTaken = users.some(function (user) {
        return user.email && user.email.toLowerCase() === email;
});
    if (emailTaken) {
        showMessage(registerNotif, "Email already registered!", false);
        return;
    }
    if (password !== confirm) {
        showMessage(registerNotif, "Password do not match.", false);
        return;
    }

    users.push({ name: name, email: email, password: password });
    saveUsers(users);

    showMessage(registerNotif, "Account created!", true);
    registerForm.reset();
});
}

const loginForm = document.getElementById("loginForm");
const loginNotif = document.getElementById("loginNotif");

if (loginForm) {
loginForm.addEventListener("submit", function (event) {
event.preventDefault();

const email = document.getElementById("loginEmail").value.trim().toLowerCase();
const password = document.getElementById("loginPass").value;
const match = getUsers().find(function (user) {
    return user.email && user.email.toLowerCase() === email && user.password === password;
});

    if (match) {
        localStorage.setItem("currentUser", match.name);
        localStorage.setItem("currentUserEmail", match.email);
        showMessage(loginNotif, "Welcome, " + match.name + "!", true);
        loginForm.reset();
        window.location.href = "index.html";
    } else {
        showMessage(loginNotif, "Incorrect email or password.", false);
    }
});
}
const currentUser = localStorage.getItem("currentUser");

const loginLink = document.getElementById("loginLink");
const registerLink = document.getElementById("registerLink");
const welcomeUser = document.getElementById("welcomeUser");
const logoutBtn = document.getElementById("logoutBtn");

if (currentUser) {
    if (loginLink) {
        loginLink.style.display = "none";
    }
    if (registerLink) {
        registerLink.style.display = "none";
    }
    if (welcomeUser) {
        welcomeUser.style.display = "inline-block";
        welcomeUser.textContent = "Welcome, " + currentUser + "!";
    }
    if (logoutBtn) {
        logoutBtn.style.display = "inline-block";
    }
    if (loginForm) {
        loginForm.style.display = "none";
    }
    if (registerForm) {
        registerForm.style.display = "none";
    }
}
if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        localStorage.removeItem("currentUser");
        localStorage.removeItem("currentEmail");
        window.location.href = "index.html";
    }); 
}

const inquiryForm = document.getElementById("inquiryForm");
const inquiryNotif = document.getElementById("inquiryNotif");
const inquiryMessage = document.getElementById("inquiryMessage");
const charCounter = document.getElementById("charCounter");

if (inquiryMessage && charCounter) {
    inquiryMessage.addEventListener("input", function() {
        charCounter.textContent =
            inquiryMessage.value.length + " / 500 characters";
    });
}
if (inquiryForm) {

inquiryForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = localStorage.getItem("currentUser");
    const email = localStorage.getItem("currentUserEmail");
        if (!name || !email) {
            showMessage(inquiryNotif,"Please log in before submitting an inquiry.",false);
            return;
        }
    const type = document.getElementById("inquiryType").value;
    const message = inquiryMessage.value.trim();
        if (!type || !message) {
        showMessage(inquiryNotif, "Please complete all fields.", false);
        return;

}
    const inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
    const newInquiry = {
        name: name,
        email: email,
        type: type,
        message: message
    };
    inquiries.push(newInquiry);
    localStorage.setItem("inquiries",JSON.stringify(inquiries));
    showMessage(inquiryNotif, "Your inquiry has been submitted successfully!", true);

    inquiryForm.reset();
    if (charCounter) {
        charCounter.textContent = "0 / 500 characters";
    }
    });
}
const ADMIN_EMAIL = "nim@gmail.com";
const loggedInEmail = localStorage.getItem("currentUserEmail");
const adminLink = document.getElementById("adminLink");
const adminContainer = document.getElementById("adminContainer");
const adminWelcome = document.getElementById("adminWelcome");
const adminLogout = document.getElementById("adminLogout");

const isAdmin = currentUser && loggedInEmail && loggedInEmail.toLowerCase() === ADMIN_EMAIL.toLowerCase();

if (adminLink) {
    if (isAdmin) {
        adminLink.style.display = "inline-block";
    } else {
        adminLink.style.display = "none";
    }
}
if (adminContainer) {

    if (isAdmin) {
        adminContainer.style.display = "block";
    if (adminWelcome) {
        adminWelcome.textContent = "Welcome, Administrator!";
    }
    const inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];
    const inquiryList = document.getElementById("inquiryList");
    const totalInquiries = document.getElementById("totalInquiries");

    if (totalInquiries) {
        totalInquiries.textContent = "Total Inquiries: " + inquiries.length;
    }
    if (inquiryList) {

    if (inquiries.length === 0) {

        inquiryList.textContent = "No inquiries available.";

    } else {

        inquiries.forEach(function(inquiry, index) {

    const card = document.createElement("div");
        card.style.background = "lightgrey";
        card.style.color = "black";
        card.style.padding = "20px";
        card.style.marginTop = "20px";
        card.style.borderRadius = "10px";
        card.style.boxShadow = "0 0 10px rgba(0,0,0,0.2)"
        
        const heading = document.createElement("h2");
        heading.textContent = "Inquiry #" + (index + 1)
        
        const name = document.createElement("p");
        name.textContent = "Name: " + inquiry.name
        
        const email = document.createElement("p");
        email.textContent = "Email: " + inquiry.email
        
        const type = document.createElement("p");
        type.textContent = "Inquiry Type: " + inquiry.type
        
        const message = document.createElement("p");
        message.textContent = "Message: " + inquiry.message
        
        card.appendChild(heading);
        card.appendChild(name);
        card.appendChild(email);
        card.appendChild(type);
        card.appendChild(message)

        inquiryList.appendChild(card)
        });
     }
}
    } else {
        adminContainer.style.display = "none";
        window.location.href = "index.html";
    }
}
if (adminContainer && !isAdmin) {
    adminContainer.style.display = "none";
    window.location.replace("index.html");
}
if (adminLogout) {

    adminLogout.addEventListener("click", function() {

        localStorage.removeItem("currentUser");
        localStorage.removeItem("currentUserEmail");
    if (adminContainer) {
        adminContainer.style.display = "none";
    }
        window.location.href = "index.html";

    });
}