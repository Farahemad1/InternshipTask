# Contact Manager

A modern, responsive contact management application built with React and Vite. Easily add, edit, delete, and search through your contacts with a clean and intuitive interface.

## Features

- ✨ **Add New Contacts** - Create contacts with name, email, phone, and category
- ✏️ **Edit Contacts** - Update existing contact information
- 🗑️ **Delete Contacts** - Remove contacts with confirmation modal
- 🔍 **Search Functionality** - Quickly find contacts by name
- 🏷️ **Category Filtering** - Filter contacts by Work, Personal, or Family
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI** - Clean, gradient-based design with smooth animations

## Technologies Used

- **React 19.2** - UI library
- **Vite 7.2** - Build tool and dev server
- **React DOM** - React renderer
- **CSS3** - Styling with modern features (backdrop-filter, animations)
- **ESLint** - Code linting and quality

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository or download the project files

2. Navigate to the project directory:
   ```bash
   cd InternshipTask
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
InternshipTask/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and other assets
│   ├── components/     # React components
│   │   ├── ContactForm.jsx
│   │   ├── ContactItem.jsx
│   │   ├── ContactList.jsx
│   │   └── Modal.jsx
│   ├── data/
│   │   └── mockContacts.js  # Initial contact data
│   ├── App.jsx         # Main application component
│   ├── App.css         # Global application styles
│   ├── main.jsx        # Application entry point
│   └── index.css       # Global CSS reset and base styles
├── index.html          # HTML template
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
└── eslint.config.js    # ESLint configuration
```

## Usage

### Adding a Contact

1. Click the **"+ Add New Contact"** button in the header
2. Fill in the contact details in the modal form
3. Select a category (Work, Personal, or Family)
4. Click **"Add Contact"** to save

### Editing a Contact

1. Click the **"Edit"** button on any contact card
2. Modify the contact information in the modal
3. Click **"Update Contact"** to save changes

### Deleting a Contact

1. Click the **"Delete"** button on any contact card
2. Confirm the deletion in the modal dialog

### Searching Contacts

- Use the search bar to filter contacts by name in real-time

### Filtering by Category

- Use the **"Filter by category"** dropdown to show only contacts from a specific category

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

This project is open source and available for educational purposes.
