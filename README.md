# Secure Chatbot with Role-Based Access Control (RBAC)

---

## 🔹 Description

This project implements a **Secure E-commerce Chatbot** with **Role-Based Access Control (RBAC)** using a full-stack architecture.

The system is designed with a **security-first approach**, integrating:

- Multi-Factor Authentication (MFA)
- Role-based authorization (RBAC)
- Secure session management (JWT)
- Input sanitization & output masking
- Tamper-evident audit logging
- Anomaly detection and rate limiting

It demonstrates how secure software design principles can be applied to protect **sensitive data, user sessions, and system integrity** in real-world applications.


---



## 🔹 Application Screenshots

### 1. Customer Registration
![Customer Registration](https://raw.githubusercontent.com/emantariq-dev/secure-chatbot-rbac/main/screenshots/register-customer.png)

### 2. Customer Login
![Customer Login](https://raw.githubusercontent.com/emantariq-dev/secure-chatbot-rbac/main/screenshots/login-customer.png)

### 3. Customer Chat Interface
![Customer Chat Interface](https://raw.githubusercontent.com/emantariq-dev/secure-chatbot-rbac/main/screenshots/customer-chat.png)

### 4. Admin Dashboard
![Admin Dashboard](https://raw.githubusercontent.com/emantariq-dev/secure-chatbot-rbac/main/screenshots/Admin-dashboard.png)



---


## 🔹 Features

- **Authentication with MFA (OTP-based login)**
- **JWT-based session management**
- **Role-Based Access Control (Admin / Customer)**
- **Secure Chat Interface**
- **PII Masking & Sensitive Data Protection**
- **Prompt Injection & XSS Protection**
- **Rate Limiting & Brute-force Protection**
- **Tamper-Evident Hash-Chained Audit Logs**
- **Anomaly Detection & Alerting**
- **Admin Dashboard for Logs & Monitoring**

---

## 🔹 Tech Stack

### Backend
- Node.js
- Express.js
- SQLite
- JWT (jsonwebtoken)
- bcrypt
- Nodemailer

### Frontend
- React.js

### Security Mechanisms
- MFA (OTP via Email)
- RBAC (Role-based access)
- HTTPS enforcement
- Input sanitization
- Hash-chained logging (SHA-256)

---

## 🔹 Installation & Setup

### 1️⃣ Clone Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
cd secure-chatbot-rbac
cd backend
npm install
npm start
cd ../frontend
npm install
npm start
