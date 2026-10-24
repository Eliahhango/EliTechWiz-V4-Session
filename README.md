<div align="center">
  <img src="public/logo.svg" width="120" height="120" alt="EliTechWiz-V4 Logo">
  <h1>✨ ELITECHWIZ-V4 ✨</h1>
  
  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.demolab.com?font=Inter&weight=700&size=25&pause=1000&color=8B5CF6&center=true&vCenter=true&width=435&lines=WhatsApp+Session+Generator;Professional+%26+Secure;Built+by+LavvorStudio" alt="Typing SVG" />
  </a>

  <p><b>Professional WhatsApp Session ID Generator by LavvorStudio</b></p>

  <p align="center">
    <a href="https://vercel.com/new/clone?repository-url=https://github.com/Eliahhango/EliTechWiz-V4-Session"><img src="https://vercel.com/button" alt="Deploy to Vercel" height="32"></a>
    <a href="https://heroku.com/deploy?template=https://github.com/Eliahhango/EliTechWiz-V4-Session"><img src="https://www.herokucdn.com/deploy/button.svg" alt="Deploy to Heroku" height="32"></a>
    <a href="https://render.com/deploy"><img src="https://render.com/images/deploy-to-render-button.svg" alt="Deploy to Render" height="32"></a>
    <a href="https://railway.app/new/import?template=https://github.com/Eliahhango/EliTechWiz-V4-Session"><img src="https://railway.app/button.svg" alt="Deploy on Railway" height="32"></a>
  </p>
</div>

<div align="center">

[![GitHub stars](https://img.shields.io/github/stars/Eliahhango/EliTechWiz-V4?style=social)](https://github.com/Eliahhango/EliTechWiz-V4-Session/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Eliahhango/EliTechWiz-V4?style=social)](https://github.com/Eliahhango/EliTechWiz-V4-Session/network)
[![MIT License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)
[![Node Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen)](https://nodejs.org/)

</div>

---

## 📌 About

**EliTechWiz-V4** is a high-performance, web-based WhatsApp Session ID Generator. It provides a seamless way to generate authentication sessions for WhatsApp bots and applications using modern web technologies.

### ✨ Features

| Feature | Description |
|---------|-------------|
| 📱 QR Code Method | Instant scan-to-connect functionality |
| 🔐 Pairing Code Method | Direct connection via phone number |
| 🎨 Premium UI | Glassmorphism design with animated backgrounds |
| ⚙️ Easy Config | Centralized management via `.settings` file |
| 🚀 Full-Stack | Built with Express, Vite, and Baileys |
| 🐳 Docker Ready | Optimized for containerized environments |

---

## 📥 Installation

```bash
git clone https://github.com/Eliahhango/EliTechWiz-V4-Session.git
cd EliTechWiz-V4
npm install
npm run dev
```

---

## 🔧 Configuration (`.settings`)

Manage your entire application branding and behavior from a single file:

```ini
webName=EliTechWiz-V4
webLogoUrl=/logo.svg
companyName=LavvorStudio
companyTagline=Build apps, WhatsApp bots, and websites
primaryColor=8B5CF6
secondaryColor=14B8A6
sessionPrefix=ELITECHWIZ-V4:~
sessionMode=short
defaultCountryCode=255
githubRepo=https://github.com/Eliahhango/EliTechWiz-V4-Session
whatsappChannel=https://whatsapp.com/channel/0029VbBr866KLaHfX8d5y32z
supportEmail=support@lavvorstudio.com
privacyPolicyUrl=/privacy
termsUrl=/terms
footerText=All rights reserved
```

---

## 📱 How to Use

### Method 1: QR Code
1. Open the application URL.
2. Click **"QR Code Method"**.
3. Open WhatsApp on your phone → Settings → Linked Devices.
4. Scan the generated QR code.
5. Your Session ID will be sent directly to your WhatsApp.

### Method 2: Pairing Code
1. Open the application URL.
2. Click **"Pairing Code Method"**.
3. Enter your WhatsApp number with country code (e.g., `255688164510`). A leading `0` is accepted when `defaultCountryCode` is set.
4. Click **"Generate Code"** and enter the 8-digit code in WhatsApp.
5. Your Session ID will be sent directly to your WhatsApp.

---

## 🔑 Session ID Format

```
ELITECHWIZ-V4:~base64_encoded_session_data
```

### Usage in Bots:

```env
SESSION_ID=ELITECHWIZ-V4:~your_generated_id
```

---

## 📁 Project Structure

```
EliTechWiz-V4/
├── server.ts         # Main Express + Vite server
├── qr.js             # QR code generation logic
├── pair.js           # Pairing code generation logic
├── config.js         # Configuration loader
├── .settings         # Application settings & branding
├── main.html         # Homepage UI
├── pair.html         # Pairing page UI
├── privacy.html      # Privacy Policy
├── terms.html        # Terms of Service
└── package.json      # Dependencies & scripts
```

---

## 👨‍💻 Author

**LavvorStudio**

- GitHub: [@Lavvordev](https://github.com/Lavvordev)
- Website not ative: [LavvorStudio](https://lavvorstudio.com)

---

## 📄 License

MIT License - Copyright (c) 2026 LavvorStudio

---

<div align="center">
  
**Made with ❤️ by LavvorStudio**

</div>
