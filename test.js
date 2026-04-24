// normal function, arrow function 

const user = {
    name: 'tippi',
    normalFn: function () {
        console.log(this.name);
    },
    arrowFn: () => {
        console.log(this.name);
    }
}

user.normalFn();
user.arrowFn();

// function normalFn2() {
//     console.log('kết quả 1', this);
// }

// new normalFn2();

// const arrowFn2 = () => {
//     console.log('kết quả 2', this);
// }
// function normalfntest() {
//     console.log('kết quả this', this);
//     const arrowFn = () => {
//         console.log('kết quả 2', this.name);
//     }
//     arrowFn();
// }
// const ob = {
//     name: 'tippi',

// }

// new Object()

// // class ClassA {
// //     constructor() {
// //         this.name = 'tippi';
// //         this.fn = 'dsds'
// //     }
// // }

// String.prototype.vnNormalize = function () {
//     return this.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
// }

// ob.name.vnNormalize();

// ob.__proto__.fn = normalfntest;
// ob.__proto__.vnNormalize = normalfntest;

// var c = {};

// console.log('ob.fn', ob.fn, c.fn, c.vnNormalize);

// class ClassA {

// }

// ClassA.prototype.fn1 = function () {
//     console.log('fn2 A nhé');
// }



// class B extends ClassA {

// }

// const b = new B();

// b.__proto__.newFn = function () {
//     console.log('newFn A nhé');
// }

// const a = new ClassA();
// a.newFn();

// const functionTest = new Function()

// function test() { //[]
//     console.log('test', args);
// }

// class A extends Function {
//     constructor() {
//         super();
//     }

//  //   this.arguments [a,b,c]
// }

// const demoA = new A('a', 'b', 'c');


//===============================================================
// var let const

// const a = {
//     name: 'tippi',
//     tuoi: '22',
//     address: 'Hoang cau',
//     school: ['tieu hoc', 'trung hoc']
// }
// const b = {
//     dai: 40,
//     rong: 20,
//     cao: 10,
//     thongTin: {
//         chieuCao: 170,
//         canNang: 60
//     }
// }

// console.log('a ban đầu', a);
// console.log('b ban đầu', b);

// const cloneA = { ...a }
// const cloneB = structuredClone(b);
// cloneA.school.push('dai hoc');
// cloneB.thongTin.chieuCao = 180;
// console.log('a sau khi clone', a);
// console.log('b sau khi clone', b);

//===============================================================