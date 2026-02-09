# ING Vault - Digital Legacy & Document Management Platform

A secure digital vault application for organizing important life documents, planning succession, and creating lasting legacy content for loved ones. Built with React and designed with Dutch legal compliance in mind.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)
![License](https://img.shields.io/badge/License-Private-red)

## Features

### 📁 Document Management
- **Legal Documents**: Wills, powers of attorney, healthcare directives, ID documents
- **Financial Documents**: Insurance policies, bank accounts, property deeds, investments
- **Digital Assets**: Online accounts, passwords, digital media, social profiles
- **Employment Contracts**: Dutch-specific labor contracts with CAO support
- **Rental Agreements**: Dutch housing law compliant with WWS points system
- **Medical Prescriptions**: Medication tracking with pharmacy integration
- **Conditional Gifts (Schenkingen)**: Dutch gift documentation with exclusion clauses

### 🤖 AI-Powered Features
- **AI Document Scanner**: OCR-based verification for uploaded documents
- **AI Contract Analyzer**: Dutch rental law compliance checking
- **AI Assistant**: Smart guidance and recommendations
- **AI Guide**: Interactive onboarding and help system

### 👨‍👩‍👧‍👦 Legacy Planning
- **Video Messages**: Record messages for loved ones with milestone-based release
- **Letters**: Write and schedule delivery of personal letters
- **Photo Albums**: Organize memories to share
- **Life Timeline**: Document important life events
- **Milestone Bank Accounts**: Set up savings accounts released at life milestones (18th birthday, graduation, marriage, first home, etc.)
- **Family Accounts**: Manage family member details with linked bank accounts

### 🔐 Security & Compliance
- 256-bit AES encryption simulation
- GDPR/AVG compliant design
- eIDAS 2.0 digital wallet integration
- Multi-language support (English/Dutch)

### 🇳🇱 Dutch Market Features
- WWS points system for rental agreements
- Huurtoeslag (housing benefit) integration
- BSN number handling
- Dutch notary requirements
- Uitsluitingsclausule for gifts
- CAO and labor law compliance

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/ing-vault.git
cd ing-vault

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
```

Builds the app for production to the `build` folder.

## Project Structure

```
ing-vault/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.js              # Main app component with routing
│   ├── index.js            # React entry point
│   ├── components/
│   │   ├── Layout/         # Header, navigation, layout components
│   │   └── shared/         # Reusable components
│   │       ├── AIAssistant.js
│   │       ├── AIContractAnalyzer.js
│   │       ├── AIScanButton.js
│   │       ├── DigitalSigning.js
│   │       ├── EIDASWallet.js
│   │       ├── FamilyVault.js
│   │       ├── LegacyContent.js
│   │       └── ...
│   ├── context/
│   │   ├── AIConfigContext.js
│   │   ├── LanguageContext.js
│   │   └── VaultContext.js
│   ├── data/
│   │   └── legalRequirements.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── DocumentDetail.js
│   │   ├── LandingPage.js
│   │   ├── Legacy.js
│   │   ├── LegalDocuments.js
│   │   ├── FinancialDocuments.js
│   │   ├── DigitalAssets.js
│   │   └── ...
│   └── styles/
│       └── index.css       # Global styles
├── package.json
└── README.md
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Run development server |
| `npm run build` | Build for production |
| `npm test` | Run tests |
| `npm run eject` | Eject from Create React App |

## Technologies Used

- **React 18.2** - UI framework
- **React Router 6** - Client-side routing
- **Lucide React** - Icon library
- **CSS3** - Custom styling with CSS variables
- **Context API** - State management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

This is a private hackathon project. Please contact the maintainers for contribution guidelines.

## License

Private - All rights reserved.

## Acknowledgments

- Built for ING Bank Hackathon 2026
- Designed with Dutch legal requirements in mind
- UI inspired by ING's design system
