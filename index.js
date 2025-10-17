//get the form to js
let myform = document.getElementById('myform')

//add eventlistener
myform.addEventListener('submit', function (event) {

    //prevent page from refreshing
    event.preventDefault()
    let basicsalary = Number(document.getElementById('basic').value)
    let benefits = Number(document.getElementById('benefits').value)

    //calling gross salary function
    let grosssalary = netsalary(basicsalary, benefits)
    document.getElementById('gross').innerHTML = grosssalary

    //calling nssf function
    let nssf = calculatenssf(grosssalary)
    document.getElementById('nssf').innerHTML = nssf


    //calling nhdf function
    let nhdf = calculatenhdf(grosssalary)
    document.getElementById('nhdf').innerHTML = nhdf

    //calling nhif function
    let nhif = calculatenhif(grosssalary)
    document.getElementById('nhif').innerHTML = nhif

    //calling taxableincome function
    let taxableincome = calculatetaxableincome(grosssalary, nssf, nhdf, nhif)
    document.getElementById('taxable').innerHTML = taxableincome

    //calling payee function
    let payee = calculatepayee(taxableincome)
    document.getElementById('payee').innerHTML = payee

    //calling net salary function
    let net_salary = calculatenetsalary(grosssalary, nhif, nhdf, nssf, payee)
    document.getElementById('net').innerHTML = net_salary

    //reset the form
    myform.reset()

})

// Gross Salary
function netsalary(basicsalary, benefits) {
    let grosssalary = basicsalary + benefits
    return grosssalary
}

// NSSF = 6% of gross
function calculatenssf(gross) {
    let nssf = 0
    if (gross <= 18000) {
        nssf = gross * 0.06
    }
    else {
        nssf = 18000 * 0.06
    }
    return nssf;
}


// NHDF = 1.5% of gross
function calculatenhdf(gross) {
    let nhdf = gross * 0.015
    return nhdf
}

// NHIF
function calculatenhif(gross) {
    let nhif = 0;

    if (gross <= 0) {
        nhif = 0;  
    }
    else if (gross <= 5999) nhif = 150;
    else if (gross <= 7999) nhif = 300;
    else if (gross <= 11999) nhif = 400;
    else if (gross <= 14999) nhif = 500;
    else if (gross <= 19999) nhif = 600;
    else if (gross <= 24999) nhif = 750;
    else if (gross <= 29999) nhif = 850;
    else if (gross <= 34999) nhif = 900;
    else if (gross <= 39999) nhif = 950;
    else if (gross <= 44999) nhif = 1000;
    else if (gross <= 49999) nhif = 1100;
    else if (gross <= 59999) nhif = 1200;
    else if (gross <= 69999) nhif = 1300;
    else if (gross <= 79999) nhif = 1400;
    else if (gross <= 89999) nhif = 1500;
    else if (gross <= 99999) nhif = 1600;
    else nhif = 1700;

    return nhif;
}

// Taxable Income
function calculatetaxableincome(gross, nssf, nhdf, nhif) {
    let taxable = gross - (nssf + nhdf + nhif);
    return taxable;
}

// Payee = 10% tax 
function calculatepayee(taxable) {
    if (taxable <= 0) return 0;

    let payee = 0;

    if (taxable <= 24000) {
        payee = taxable * 0.1;
    }
    else if (taxable <= 32333) {
        payee = (24000 * 0.1) + ((taxable - 24000) * 0.25);
    }
    else {
        payee = (24000 * 0.1) + (8333 * 0.25) + ((taxable - 32333) * 0.3);
    }

    //return personal relief 2400
    payee = payee - 2400;
    return payee;
}

// Net Salary
function calculatenetsalary(gross, nhif, nhdf, nssf, payee) {
    let net = gross - (nssf + nhdf + nhif + payee);
    return net;
}