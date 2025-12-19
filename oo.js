var user = {
    name: 'yuan',
    age: '21',
    showMsg: function () {
        alert("HI,I'm " + this.name + "," + this.age + "years old now");
    }

};

//user.name = "XXX";
//user.age = "100";

document.getElementById("name").placeholder = user.name;
document.getElementById("age").placeholder = user.age;
document.getElementById("user").innerHTML = user.name + "<br>" + user.age + "歲<br>";

var score = {
    A: 10,
    B: 9.5,
    C: 9.0,
    showMsg: function () {
        alert("A: " + this.A + "，B: " + this.B + "，C: " + this.C);
    }
};