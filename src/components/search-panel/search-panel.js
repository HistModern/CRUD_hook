import { useState } from 'react';
import './search-panel.css';

function SearchPanel({ onUpdateSearch }) {
    const [term, setTerm] = useState('');

    const handleUpdateSearch = (e) => {
        const nextTerm = e.target.value;
        setTerm(nextTerm);
        onUpdateSearch(nextTerm);
    };

    return (
        <input 
            type="text"
            className="form-control search-input"
            placeholder="Найти сотрудника"
            value={term}
            onChange={handleUpdateSearch}
        />
    );
}

export default SearchPanel;
