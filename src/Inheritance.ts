interface IPersonData {
    name: string;
    secondName: string;
    age: number;
}

interface IStudentData extends IPersonData {
    phone: string;
}

/*
Напишите конструктор, который принимает в качестве параметра объект с интерфейсом IPersonData
Добавьте метод getData(), возвращающий объект, соответствующий интерфейсу IPersonData
*/
export class Person {
    readonly _name: string;
    readonly _secondName: string;
    readonly _age: number;

    constructor(data: IPersonData) {
        this._name = data.name;
        this._secondName = data.secondName;
        this._age = data.age;
    }

    getData(): IPersonData {
        return {
            name: this._name,
            secondName: this._secondName,
            age: this._age,
        };
    }
}

/*
Напишите конструктор, который принимает в качестве параметра объект с интерфейсом IStudentData
Добавьте метод getData(), возвращающий объект, соответствующий интерфейсу IStudentData
*/
export class Student extends Person {
    readonly _phone: string;

    constructor(data: IStudentData) {
        super(data); // Вызываем конструктор родительского класса Person
        this._phone = data.phone;
    }

    getData(): IStudentData {
        return {
            ...super.getData(), // Берем данные из родительского класса
            phone: this._phone,
        };
    }
}
