import { Component } from 'react';

import './app.css';
import AppInfo from '../app-info/app-info';
import SearchPanel from '../search-panel/search-panel';
import AppFilter from '../app-filter/app-filter';
import EmployersList from '../employers-list/employers-list';
import EmployersAddForm from '../employers-add-form/employers-add-form'

class  App extends Component {
    constructor (props){
        super(props);
        this.state = {
            data : [ {name: 'John C.', salary: 800, increase: false , Rise : false , id : 1},
            {name: 'Alex M.', salary: 3000, increase: true, Rise : false , id : 2},
            {name: 'Carl W.', salary: 5000, increase: false, Rise : false , id : 3},],
            term : '',
            filter: ''
        }
        this.MaxID = 4;
    };
    
    deleteIem = (id) => {
        this.setState(({data}) => {
            // const index = data.findIndex(elem => elem.id == id);
            // const befor = data.slice(0 , index);
            // const after = data.slice(index + 1);

            // const newarr = [...befor , ...after]

            return{
                data : data.filter(item => item.id !== id)
            }
        })
    }
    AddUser = (name, salary) => {
        if (salary.trim() === "" || name.trim() === ""){
            return;
        }

        const newUser = {
            name: name,
            salary: salary,
            Rise : false,
            id: this.MaxID + 1
        }
        this.MaxID = this.MaxID + 1;
        this.setState(({data}) => {
            const newArr = [...data, newUser];
            return {
                data: newArr
            }
        })
    }

    onToggleIncrease = (id) => {
        // this.setState(({data}) => {
        //     const index = data.findIndex(elem => elem.id === id)

        //     const old = data[index];
        //     const newItem = {...old, increase : !old.increase};
        //     const newArr = [...data.slice(0, index), newItem, ...data.slice(index + 1)];
            
        //     return{
        //         data: newArr
        //     }
        // })
        this.setState(({data}) => ({
            data: data.map(item =>  {
                if(item.id === id){
                    return { ...item, increase : !item.increase}
                }
                return item;
            })
        }))
    }

    onToggleRise = (id) => {
        this.setState(({data}) => ({
            data: data.map(item =>  {
                if(item.id === id){
                    return { ...item, Rise : !item.Rise}
                }
                return item;
            })
        }))
    }

    onUpdateSearch = (term) => {
        this.setState({term});
    }

    filterPost = (items, filter) => {
        switch(filter) {
            case 'rise':
                return items.filter(item => item.Rise);
            case 'moreThen1000':
                return items.filter(item => item.salary > 1000);
            default:
                return items;
        }
    }

    onFilterSelect = (filter) => {
        this.setState({filter})
    }

    serchEmp = (items, term) => {
        if (term.length === 0) {
            return items;
        }
        return items.filter(item => {
            return item.name.indexOf(term) > -1;
        });
    }



    render(){
        const {data, term, filter} = this.state;
        const employees = this.state.data.length;
        const increased = this.state.data.filter(item => item.increase).length;
        const visibledata =this.filterPost(this.serchEmp(data, term), filter)
        return(
            <div className="app">
                <AppInfo
                employees = {employees}
                increased = {increased}/>

                <div className="search-panel">
                    <SearchPanel 
                    onUpdateSearch = {this.onUpdateSearch}/>
                    <AppFilter
                    filter ={filter}
                    onFilterSelect = {this.onFilterSelect}/>
                </div>
                <EmployersList 
                    data={visibledata}
                    onDelete={this.deleteIem}
                    onToggleIncrease = {this.onToggleIncrease}
                    onToggleRise = {this.onToggleRise}/>
                <EmployersAddForm 
                name={this.state.name}
                salary ={this.state.salaty}
                onAddUser = {this.AddUser}
                />
            </div>
        )
    }
}

export default App;
