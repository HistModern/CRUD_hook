import EmployersListItem from '../employers-list-item/employers-list-item';
import './employers-list.css';

    const EmployersList = ({data, onDelete, onToggleIncrease , onToggleRise}) => {

        const elements = data.map(item => {
            const {id , ...itemprops} = item;
            return (
                <EmployersListItem key={id} {...itemprops}
                onDelete = {() => onDelete(id)}
                onToggleIncrease = {() => onToggleIncrease(id)}
                onToggleRise = {() => onToggleRise(id)}/>
            )
        })
        
        return (
            <ul className="app-list list-group">
                {elements}
            </ul>
        )
    }

export default EmployersList;
