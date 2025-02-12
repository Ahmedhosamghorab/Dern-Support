export default class User{
    constructor(name,role,id){
        this.name = name
        this.role = role
        this.id = id
    }
    name(){
        return this.name
    }
    role(){
        return this.role
    }
    id(){
        return this.id
    }
}