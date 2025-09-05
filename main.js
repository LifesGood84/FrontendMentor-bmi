import './scss/style.scss'

const metricSelector = document.querySelector('#metric');
const imperialSelector = document.querySelector('#imperial');
const results = document.querySelector('.header__results');
const metricInputs = document.querySelector('.header__inputs-metric');
const imperialInputs = document.querySelector('.header__inputs-imperial');

let heightCM = 0;
let weightKG = 0;
let BMI = 0;
let weightMin = 0;
let weightMax = 0;
let weightMinLbs = 0;
let weightMaxLbs = 0;
let conclusion;

let heightFt = 0;
let heightIn = 0;
let weightSt = 0;
let weightLbs = 0;


// default calculator on page open
function openCalculator(){
    console.log("use metric calculator");

    imperialInputs.innerHTML = ``;

    metricInputs.innerHTML = `
        <div>
            <label class="header__height" for="height">Height</label>
            <div class="header__input-block height">
                <input class="header__input" type="number" id="height-cm" placeholder="cm" value="0">
                <span class="header__placehoder">cm</span>
            </div>
        </div>
        <div>
            <label class="header__weight" for="weight">Weight</label>
            <div class="header__input-block">
                <input class="header__input" type="number" id="weight-kg" placeholder="kg" value="0">
                <span class="header__placehoder">kg</span>
            </div>
        </div>
        `

    results.innerHTML = `
        <h3 class="header__welcome-text-h3">Welcome!</h3>
        <p class="header__welcome-text-p">Enter your height and weight and you’ll see your BMI result here</p>
        `

    let metricHeight = document.querySelector('#height-cm');
    let metricWeight = document.querySelector("#weight-kg");
    BMI = '';


    // clear 0 from input when user click into it
    metricHeight.addEventListener('focus', function() {
        if (metricHeight.value === "0") {
            metricHeight.value = "";
            metricHeight.placeholder = "";
        }
    })
    metricHeight.addEventListener('blur', function() {
        if (metricHeight.value === "") {
            metricHeight.value = 0;
        }
    })

    metricWeight.addEventListener('focus', function() {
        if (metricWeight.value === "0") {
            metricWeight.value = "";
            metricWeight.placeholder = "";
        }
    })
    metricWeight.addEventListener('blur', function() {
        if (metricWeight.value === "") {
            metricWeight.value = 0;
    }
    })

    // capture user inputs and make calulations - metric
    metricHeight.addEventListener('input', function(){
        heightCM = metricHeight.value;
        calculateBMI(heightCM, weightKG);
    })
    metricWeight.addEventListener('input', function(){
        weightKG = metricWeight.value;
        calculateBMI(heightCM, weightKG);
    })    
}

function calculateBMI (heightCM, weightKG) {

    heightCM = parseFloat(heightCM);
    weightKG = parseFloat(weightKG);

    console.log('height-cm', heightCM);
    console.log('weight-kg', weightKG)

    weightMin = (18.5 * ((heightCM / 100) * (heightCM / 100))).toFixed(1);
    weightMax = (24.9 * ((heightCM / 100) * (heightCM / 100))).toFixed(1);

    weightMinLbs = weightMin * 2.2046;
    weightMaxLbs = weightMax * 2.2046;

    let weightMinStones = Math.trunc(weightMinLbs / 14); // returns full number
    let weightMinRemainingLbs = Math.floor(weightMinLbs - weightMinStones * 14);
    let weightMaxStones = Math.trunc(weightMaxLbs / 14); // returns full number
    let weightMaxRemainingLbs = Math.floor(weightMaxLbs - weightMaxStones * 14);

    if(heightCM > 0 & weightKG > 0) {
        BMI = (weightKG / ((heightCM / 100) * (heightCM / 100))).toFixed(1);
        console.log("this is your BMI:", BMI);

        if(weightKG < weightMin) {
            conclusion = 'underweight';
        } else if (weightKG > weightMax) {
            conclusion = 'overweight';
        } else {
            conclusion = 'a healthy weight';
        }

        if (metricSelector.checked === true) {
            results.innerHTML = `
                <div class="header__calculations">
                    <div class="header__calculations-block">
                        <p class="header__bmi">Your BMI is...</p>
                        <span class="header__result">${BMI}</span>
                    </div>
                    <div class="header__calculations-block">
                        <p class="header__conclusion">Your BMI suggests you're ${conclusion}. Your ideal weight is between <span>${weightMin}kgs - ${weightMax}kgs.</span></p>
                    </div>
                </div>
                `      
        } else if (imperialSelector.checked === true) {
            results.innerHTML = `
                <div class="header__calculations">
                    <div class="header__calculations-block">
                        <p class="header__bmi">Your BMI is...</p>
                        <span class="header__result">${BMI}</span>
                    </div>
                    <div class="header__calculations-block">
                        <p class="header__conclusion">Your BMI suggests you're ${conclusion}. Your ideal weight is between <span>${weightMinStones}st ${weightMinRemainingLbs}lbs - ${weightMaxStones}st ${weightMaxRemainingLbs}lbs.</span></p>
                    </div>
                </div>            
                `
        }

 
    }
    
    if (isNaN(heightCM) || isNaN(weightKG)) {
        results.innerHTML = `
            <div class="header__calculations">
                <div class="header__calculations-block">
                    <p class="header__bmi">Your BMI is...</p>
                    <span class="header__result">...</span>
                </div>
                <div class="header__calculations-block">
                    <p class="header__conclusion">Your BMI suggests you're ... . Your ideal weight is between <span>... - ...</span></p>
                </div>
            </div>            
            `
    }

}


metricSelector.addEventListener('change', (event) => {
    weightKG = 0;
    heightCM = 0;   
    openCalculator()
});


imperialSelector.addEventListener('change', (event) => {   
    weightKG = 0;
    heightCM = 0;
    
    metricSelector.checked = false;
    console.log("use imperial calculator");
    
    metricInputs.innerHTML = ``;

    imperialInputs.innerHTML = `
        <label class="header__height" for="height">Height</label>
        <div class="header__ft-in">
            <div class="header__input-block imperial">
                <input class="header__input" type="number" id="height-ft" placeholder="ft" value="0">
                <span class="header__placehoder">ft</span>
            </div>
            <div class="header__input-block imperial">
                <input class="header__input" type="number" id="height-in" placeholder="in" value="0">
                <span class="header__placehoder">in</span>
            </div>
        </div>

        <label class="header__weight" for="weight">Weight</label>
        <div class="header__st-lbs">                
            <div class="header__input-block imperial">
                <input class="header__input" type="number" id="weight-st" placeholder="st" value="0">
                <span class="header__placehoder">st</span>
            </div>
            <div class="header__input-block imperial">
                <input class="header__input" type="number" id="weight-lbs" placeholder="lbs" value="0">
                <span class="header__placehoder">lbs</span>
            </div>
        </div>
        `
    
    results.innerHTML = `
        <h3 class="header__welcome-text-h3">Welcome!</h3>
        <p class="header__welcome-text-p">Enter your height and weight and you’ll see your BMI result here</p>
        `
    
    let imperialHeightFt = document.querySelector('#height-ft');
    let imperialHeightIn = document.querySelector('#height-in')
    let imperialWeightSt = document.querySelector('#weight-st');
    let imperialWeightLbs = document.querySelector('#weight-lbs');

    // let heightFt = 0;
    // let heightIn = 0;
    // let weightSt = 0;
    // let weightLbs = 0;
    BMI = '';

    // clear 0 from input fields
    // FT
    imperialHeightFt.addEventListener('focus', function() {
        if (imperialHeightFt.value === "0") {
            imperialHeightFt.value = "";
            imperialHeightFt.placeholder = "";
        }
    })
    imperialHeightFt.addEventListener('blur', function() {
        if (imperialHeightFt.value === "") {
            imperialHeightFt.value = 0;
        }
    })
    // IN
    imperialHeightIn.addEventListener('focus', function() {
        if (imperialHeightIn.value === "0") {
            imperialHeightIn.value = "";
            imperialHeightIn.placeholder = "";
        }
    })
    imperialHeightIn.addEventListener('blur', function() {
        if (imperialHeightIn.value === "") {
            imperialHeightIn.value = 0;
        }
    })
    // ST
    imperialWeightSt.addEventListener('focus', function() {
        if (imperialWeightSt.value === "0") {
            imperialWeightSt.value = "";
            imperialWeightSt.placeholder = "";
        }
    })
    imperialWeightSt.addEventListener('blur', function() {
        if (imperialWeightSt.value === "") {
            imperialWeightSt.value = 0;
        }
    })
    // LBS
    imperialWeightLbs.addEventListener('focus', function() {
        if (imperialWeightLbs.value === "0") {
            imperialWeightLbs.value = "";
            imperialWeightLbs.placeholder = "";
        }
    })
    imperialWeightLbs.addEventListener('blur', function() {
        if (imperialWeightLbs.value === "") {
            imperialWeightLbs.value = 0;
        }
    })

    // capture user inputs and make calulations - imperial
    imperialHeightFt.addEventListener('input', function(){
        heightFt = parseFloat(imperialHeightFt.value) || 0;
        checkAndCalculateImperial();
    })
    imperialHeightIn.addEventListener('input', function(){
        heightIn = parseFloat(imperialHeightIn.value) || 0;
        checkAndCalculateImperial();
    })
    imperialWeightSt.addEventListener('input', function(){
        weightSt = parseFloat(imperialWeightSt.value) || 0;
        checkAndCalculateImperial();
    })
    imperialWeightLbs.addEventListener('input', function(){
        weightLbs = parseFloat(imperialWeightLbs.value) || 0;
        checkAndCalculateImperial();
    })    
})

function checkAndCalculateImperial(){
    // check if sum of both fields greater than 0 meaning that at least 1 field contains value
    const totalHeight = heightFt + heightIn;
    const totaWeight = weightSt + weightLbs;

    if (totalHeight > 0 && totaWeight > 0) {
        const {heightCM, weightKG} = ImperialToMetric(heightFt, heightIn, weightSt, weightLbs);
        calculateBMI(heightCM, weightKG);
    } else {
        weightKG = isNaN;
        calculateBMI(heightCM, weightKG);
    }
}

function ImperialToMetric(feet, inches, stones, pounds) {
    const totalInches = feet * 12 + inches;
    const totalPounds = stones * 14 + pounds;

    heightCM = totalInches * 2.54;
    weightKG = totalPounds * 0.453592;

    console.log(heightCM, 'cm', weightKG, 'kg')

    return{heightCM, weightKG}
}




openCalculator();


