import {IResolvers} from '@graphql-tools/utils';
import { peopleDataSource } from '../../data/peopledata';

const peopleResolver: IResolvers={
    Query:{
        getPeople: () => peopleDataSource,
        getPersonByname: (parent, {name}) =>{
            return peopleDataSource.filter(peopleDataSource => peopleDataSource.name.toLowerCase);
        }
    },
    Mutation: {
        createPerson: (parent, {input }) =>{
            const newPerson ={
                id: String(peopleDataSource.length + 1),
                ...input
            };
            peopleDataSource.push(newPerson);
            return newPerson;
        },
        uptadePerson: (parent, {id, input})=>{
            const personIndex = peopleDataSource.findIndex(person => person.id == id);
            if (personIndex !==-1){
                const uptadePerson = {
                    id,
                    ...input
                };
                peopleDataSource[personIndex] = uptadePerson;
                return uptadePerson;
            }
            throw new Error("person not found");
        },
        deletePerson: (parent, {id }) =>{
            const personIndex = peopleDataSource.findIndex(person => person.id === id);
            if (personIndex !== -1){
                peopleDataSource.splice(personIndex, 1);
                return true;
            }
            throw new Error("Person not found");
        }
    }
}



export default peopleResolver;