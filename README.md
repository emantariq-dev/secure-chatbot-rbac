# Secure Chatbot with Role-Based Access Control (RBAC)

**A Security-Focused Full-Stack E-Commerce Chatbot**

A full-stack web application designed to demonstrate secure customer interactions, role-based access management, and practical web application security controls.

The application provides separate experiences for **Admin** and **Customer** users, combining authentication, protected chatbot functionality, sensitive data protection, and centralized security monitoring.

The project focuses on applying security principles throughout the application lifecycle, from user authentication and access authorization to audit logging and suspicious activity detection.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Key Features](#key-features)
3. [Technology Stack](#technology-stack)
4. [Application Preview](#application-preview)
5. [Security Implementation](#security-implementation)
6. [Installation and Setup](#installation-and-setup)

---

## Project Overview

The application is built around a security-first approach, with multiple layers of protection integrated into its authentication, authorization, communication, and data-handling processes.

It supports two user roles:

- **Customer:** Accesses the chatbot through an authenticated interface.
- **Admin:** Has access to administrative functionality and security monitoring.

Beyond the chatbot functionality, the project demonstrates the implementation of security controls commonly considered in secure web application development.

### Security Objectives

| Security Area | Implementation |
|---|---|
| Identity and Access Management | Multi-Factor Authentication and Role-Based Access Control |
| Authentication and Sessions | JWT authentication, token validation, and token revocation |
| Credential Security | Password hashing using bcrypt |
| Application Security | Input sanitization, XSS protection, and prompt injection defense |
| Data Confidentiality | PII redaction and sensitive information masking |
| Secure Communication | HTTPS enforcement |
| Security Monitoring | Anomaly detection and administrative monitoring |
| Audit Integrity | SHA-256 hash-chained audit logging |

---

## Key Features

### Authentication and Access Management

- Email-based OTP verification for Multi-Factor Authentication (MFA).
- JWT-based user authentication.
- Role-Based Access Control (RBAC) for Admin and Customer users.
- Protected application resources and role-specific permissions.
- Password hashing using bcrypt.
- Token validation and revocation.

### Chatbot and Application Security

- Authenticated customer chatbot interactions.
- Input sanitization and validation.
- Prompt injection protection.
- Cross-Site Scripting (XSS) protection.
- Rate limiting to control excessive requests.
- HTTPS enforcement for secure communication.

### Data Protection and Security Monitoring

- Personally Identifiable Information (PII) redaction.
- Sensitive information masking.
- SHA-256 hash-chained audit logs for tamper-evident logging.
- Anomaly detection for identifying suspicious activity.
- Administrative dashboard for security monitoring and audit visibility.

---

## Technology Stack

| Component | Technologies |
|---|---|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | SQLite |
| Authentication and Credentials | JSON Web Tokens (jsonwebtoken), bcrypt |
| Email Integration | Nodemailer |
| Security and Data Protection | MFA, RBAC, HTTPS, PII Redaction, Input Validation |
| Application Protection | XSS Protection, Prompt Injection Defense, Rate Limiting |
| Audit and Integrity | SHA-256 Hash-Chained Logging |

---

## Application Preview

The following screenshots showcase the application's main interfaces and functionality for Customer and Admin users.

### Customer Registration and Login

<p align="center">
  <img src="screenshots/register-customer.PNG" width="48%" alt="Customer Registration">
  &nbsp;
  <img src="screenshots/login-customer.PNG" width="48%" alt="Customer Login">
</p>

<p align="center">
  <sub>Customer Registration</sub>
  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
  <sub>Customer Login</sub>
</p>

### Customer Chat Interface

<p align="center">
  <img src="screenshots/customer-chat.PNG" width="85%" alt="Customer Chat Interface">
</p>

<p align="center">
  <sub>Secure Customer Chat Interface</sub>
</p>

### Admin Dashboard

<p align="center">
  <img src="screenshots/Admin-dashboard.PNG" width="85%" alt="Admin Dashboard">
</p>

<p align="center">
  <sub>Administrative Dashboard and Monitoring</sub>
</p>

---

## Security Implementation

This section provides visual evidence of the security controls implemented in the application.

### 1. Authentication and Multi-Factor Authentication (MFA)

Implements OTP-based email verification as an additional authentication layer to strengthen account security.

<p align="center">
  <img src="security-controls/authentication-mfa-1.PNG" width="80%" alt="Authentication and MFA">
</p>

### 2. Role-Based Access Control (RBAC)

Implements role-based permissions and access restrictions, ensuring that Admin and Customer users can only access authorized resources and functionality.

<p align="center">
  <img src="security-controls/rbac-1.PNG" width="48%" alt="RBAC Implementation">
  &nbsp;
  <img src="security-controls/rbac-2.PNG" width="48%" alt="RBAC Access Control">
</p>

### 3. JWT Authentication and Enforcement

Demonstrates JWT-based authentication, token validation, and session verification to protect authenticated application resources.

<p align="center">
  <img src="security-controls/jwt-enforcement-1.PNG" width="80%" alt="JWT Enforcement">
</p>

### 4. Token Revocation

Demonstrates the token revocation mechanism for invalidating authentication tokens and preventing their continued use.

<p align="center">
  <img src="security-controls/token-revocation-1.PNG" width="80%" alt="Token Revocation">
</p>

### 5. Password Hashing

Demonstrates secure password hashing using bcrypt to protect user credentials during storage.

<p align="center">
  <img src="security-controls/password-hashing-1.PNG" width="80%" alt="Password Hashing">
</p>

### 6. HTTPS Enforcement

Demonstrates HTTPS configuration, enforcement, and verification to secure communication between the client and server.

<p align="center">
  <img src="security-controls/https-enforcement-1.PNG" width="48%" alt="HTTPS Enforcement">
  &nbsp;
  <img src="security-controls/https-enforcement-2.PNG" width="48%" alt="HTTPS Configuration">
</p>

<p align="center">
  <sub>HTTPS Enforcement and Configuration</sub>
</p>

<p align="center">
  <img src="security-controls/https-enforcement-3.PNG" width="80%" alt="HTTPS Verification">
</p>

### 7. PII Redaction and Sensitive Data Protection

Demonstrates the redaction and protection of Personally Identifiable Information (PII) and other sensitive data to minimize unnecessary data exposure.

<p align="center">
  <img src="security-controls/pii-redaction-1.PNG" width="48%" alt="PII Redaction">
  &nbsp;
  <img src="security-controls/pii-redaction-2.PNG" width="48%" alt="Sensitive Data Protection">
</p>

### 8. Prompt Injection Defense

Demonstrates security controls designed to identify and defend against prompt injection attempts targeting the chatbot.

<p align="center">
  <img src="security-controls/prompt-injection-1.PNG" width="48%" alt="Prompt Injection Defense">
  &nbsp;
  <img src="security-controls/prompt-injection-2.PNG" width="48%" alt="Prompt Injection Protection">
</p>

### 9. Cross-Site Scripting (XSS) Protection

Demonstrates protection mechanisms against Cross-Site Scripting (XSS) attacks through secure input handling and validation.

<p align="center">
  <img src="security-controls/xss-protection-1.PNG" width="80%" alt="XSS Protection">
</p>

### 10. Rate Limiting

Demonstrates request rate limiting to control excessive or repeated requests and help mitigate abuse and brute-force attempts.

<p align="center">
  <img src="security-controls/rate-limiting-1.PNG" width="48%" alt="Rate Limiting">
  &nbsp;
  <img src="security-controls/rate-limiting-2.PNG" width="48%" alt="Rate Limiting Implementation">
</p>

### 11. Tamper-Evident Hash-Chained Audit Logs

Demonstrates SHA-256-based hash-chained audit logging to maintain log integrity and support the detection of unauthorized modifications.

<p align="center">
  <img src="security-controls/hash-chained-logs-1.PNG" width="85%" alt="Hash-Chained Audit Logs">
</p>

### 12. Anomaly Detection

Demonstrates suspicious activity detection and security alerting to support security monitoring and identification of potentially abnormal behavior.

<p align="center">
  <img src="security-controls/anomaly-detection-1.PNG" width="48%" alt="Anomaly Detection">
  &nbsp;
  <img src="security-controls/anomaly-detection-2.PNG" width="48%" alt="Anomaly Detection Monitoring">
</p>

---

## Installation and Setup

### Prerequisites

Ensure the following tools are installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/emantariq-dev/secure-chatbot-rbac.git
```

### 2. Navigate to the Project Directory

```bash
cd secure-chatbot-rbac
```

### 3. Navigate to the Backend Directory

```bash
cd backend
```

### 4. Install Dependencies

```bash
npm install
```

### 5. Check Available Scripts

```bash
npm run
```

Review the scripts listed in `backend/package.json` and use the appropriate command to start the backend application.

---
