let expression = '';

function appendValue(value){

    expression += value;
    document.getElementById('display').value = expression;

}

function clearDisplay(){

    expression = '';
    document.getElementById('display').value = '';

}

function deleteLast(){

    expression = expression.slice(0,-1);
    document.getElementById('display').value = expression;

}

function calculate(){

    try{

        expression = eval(expression).toString();
        document.getElementById('display').value = expression;

    }

    catch{

        document.getElementById('display').value = 'Error';
        expression = '';

    }

}

document.addEventListener('keydown',function(event){

    const key = event.key;

    if(!isNaN(key) || ['+','-','*','/','.','%'].includes(key)){

        appendValue(key);

    }

    else if(key === 'Enter'){

        calculate();

    }

    else if(key === 'Backspace'){

        deleteLast();

    }

    else if(key === 'Escape'){

        clearDisplay();

    }

});
