import { useRef, useState } from 'react';

import './app.css';
import AppInfo from '../app-info/app-info';
import SearchPanel from '../search-panel/search-panel';
import AppFilter from '../app-filter/app-filter';
import EmployersList from '../employers-list/employers-list';
import EmployersAddForm from '../employers-add-form/employers-add-form'

function App() {
    const [data, setData] = useState([
        {name: 'John C.', salary: 800, increase: false , Rise : false , id : 1},
        {name: 'Alex M.', salary: 3000, increase: true, Rise : false , id : 2},
        {name: 'Carl W.', salary: 5000, increase: false, Rise : false , id : 3},
    ]);
    const [term, setTerm] = useState('');
    const [filter, setFilter] = useState('');
    const MaxID = useRef(4);
    
    const deleteIem = (id) => {
        setData((prevData) => prevData.filter(item => item.id !== id));
    }

    const AddUser = (name, salary) => {
        if (salary.trim() === "" || name.trim() === ""){
            return;
        }

        const newUser = {
            name: name,
            salary: salary,
            Rise : false,
            id: MaxID.current + 1
        }
        MaxID.current = MaxID.current + 1;
        setData((prevData) => [...prevData, newUser]);
    }

    const onToggleIncrease = (id) => {
        // this.setState(({data}) => {
        //     const index = data.findIndex(elem => elem.id === id)

        //     const old = data[index];
        //     const newItem = {...old, increase : !old.increase};
        //     const newArr = [...data.slice(0, index), newItem, ...data.slice(index + 1)];
            
        //     return{
        //         data: newArr
        //     }
        // })
        setData((prevData) => prevData.map(item =>  {
                if(item.id === id){
                    return { ...item, increase : !item.increase}
                }
                return item;
            }))
    }

    const onToggleRise = (id) => {
        setData((prevData) => prevData.map(item =>  {
                if(item.id === id){
                    return { ...item, Rise : !item.Rise}
                }
                return item;
            }))
    }

    const onUpdateSearch = (term) => {
        setTerm(term);
    }

    const filterPost = (items, filter) => {
        switch(filter) {
            case 'rise':
                return items.filter(item => item.Rise);
            case 'moreThen1000':
                return items.filter(item => item.salary > 1000);
            default:
                return items;
        }
    }

    const onFilterSelect = (filter) => {
        setFilter(filter)
    }

    const serchEmp = (items, term) => {
        if (term.length === 0) {
            return items;
        }
        return items.filter(item => {
            return item.name.indexOf(term) > -1;
        });
    }



    const employees = data.length;
    const increased = data.filter(item => item.increase).length;
    const visibledata = filterPost(serchEmp(data, term), filter)

    return(
        <div className="app">
            <AppInfo
            employees = {employees}
            increased = {increased}/>

            <div className="search-panel">
                <SearchPanel 
                onUpdateSearch = {onUpdateSearch}/>
                <AppFilter
                filter ={filter}
                onFilterSelect = {onFilterSelect}/>
            </div>
            <EmployersList 
                data={visibledata}
                onDelete={deleteIem}
                onToggleIncrease = {onToggleIncrease}
                onToggleRise = {onToggleRise}/>
            <EmployersAddForm 
            onAddUser = {AddUser}
            />
        </div>
    )
}

export default App;
