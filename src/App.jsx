import { useState, useMemo } from 'react';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import Modal from './components/Modal';
import { initialContacts, categories } from './data/mockContacts';
import './App.css';

function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [editingContact, setEditingContact] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter and search contacts
  const filteredContacts = useMemo(() => {
    return contacts.filter(contact => {
      const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || contact.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [contacts, searchTerm, selectedCategory]);

  const handleAddContact = (contactData) => {
    const newContact = {
      ...contactData,
      id: Date.now() // Simple ID generation
    };
    setContacts([...contacts, newContact]);
    setShowForm(false);
  };

  const handleUpdateContact = (contactData) => {
    setContacts(contacts.map(contact =>
      contact.id === editingContact.id
        ? { ...contactData, id: editingContact.id }
        : contact
    ));
    setEditingContact(null);
    setShowForm(false);
  };

  const handleSaveContact = (contactData) => {
    if (editingContact) {
      handleUpdateContact(contactData);
    } else {
      handleAddContact(contactData);
    }
  };

  const handleEditContact = (contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  const handleDeleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingContact(null);
  };

  const handleShowAddForm = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Contact Manager</h1>
        <button 
          className="btn btn-primary btn-add" 
          onClick={handleShowAddForm}
          disabled={showForm}
        >
          + Add New Contact
        </button>
      </header>

      <main className="app-main">
        <ContactList
          contacts={filteredContacts}
          onEdit={handleEditContact}
          onDelete={handleDeleteContact}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
        />

        <Modal
          isOpen={showForm}
          onClose={handleCancelForm}
          title={editingContact ? 'Edit Contact' : 'Add New Contact'}
          size="large"
        >
          <ContactForm
            key={editingContact ? editingContact.id : 'new'}
            contact={editingContact}
            onSave={handleSaveContact}
            onCancel={handleCancelForm}
          />
        </Modal>
      </main>

      <footer className="app-footer">
        <p>Total Contacts: {contacts.length} | Showing: {filteredContacts.length}</p>
      </footer>
    </div>
  );
}

export default App;
