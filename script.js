let msg = ["早安！", "午安！", "晚安！"];
let i = 0;

function show() {
    document.getElementById("demo").innerHTML = msg[i];
    i = (i + 1) % msg.length;
}

show();
setInterval(show, 2000);
