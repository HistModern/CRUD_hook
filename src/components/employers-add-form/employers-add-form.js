import { useState } from 'react';

import './employers-add-form.css'


function EmployersAddForm({ onAddUser }) {
    const [name, setName] = useState('');
    const [salary, setSalary] = useState('');

    const onValueChange = (e) => {
        const { name: fieldName, value } = e.target;
        if (fieldName === 'name') setName(value);
        if (fieldName === 'salary') setSalary(value);
    };

    return(
    <div className="app-add-form">
        <h3>Добавьте нового сотрудника</h3>
        <form
            className="add-form d-flex"
            onSubmit={(e) => e.preventDefault()}>
            <input type="text"
            className="form-control new-post-label"
            placeholder="Как его зовут?"
            name={"name"} 
            value={name}
            onChange={onValueChange}/>
            <input type="number"
            className="form-control new-post-label"
            placeholder="З/П в $?" 
            name={"salary"}
            value={salary}
            onChange={onValueChange}/>
            <button type="submit"
            onClick={() => onAddUser(name, salary)}
            className="btn btn-outline-light">Добавить</button>
        </form>

    </div>
    )
}

 export default EmployersAddForm;