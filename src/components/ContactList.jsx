import ContactItem from './ContactItem';
import './ContactList.css';

function ContactList({ contacts, onEdit, onDelete, searchTerm, onSearchChange, selectedCategory, onCategoryChange, categories }) {
  return (
    <div className="contact-list-container">
      <div className="controls">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search contacts by name..."
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="search-input"
          />
        </div>
        
        <div className="filter-box">
          <label htmlFor="category-filter">Filter by category:</label>
          <select
            id="category-filter"
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="category-filter"
          >
            <option value="All">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="contacts-grid">
        {contacts.length === 0 ? (
          <p className="no-contacts">No contacts found. {searchTerm || selectedCategory !== 'All' ? 'Try adjusting your filters.' : 'Add your first contact!'}</p>
        ) : (
          contacts.map(contact => (
            <ContactItem
              key={contact.id}
              contact={contact}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default ContactList;
