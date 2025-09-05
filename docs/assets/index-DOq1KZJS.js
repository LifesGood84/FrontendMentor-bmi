(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const s of t)if(s.type==="childList")for(const _ of s.addedNodes)_.tagName==="LINK"&&_.rel==="modulepreload"&&a(_)}).observe(document,{childList:!0,subtree:!0});function i(t){const s={};return t.integrity&&(s.integrity=t.integrity),t.referrerPolicy&&(s.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?s.credentials="include":t.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function a(t){if(t.ep)return;t.ep=!0;const s=i(t);fetch(t.href,s)}})();const w=document.querySelector("#metric"),M=document.querySelector("#imperial"),u=document.querySelector(".header__results"),E=document.querySelector(".header__inputs-metric"),k=document.querySelector(".header__inputs-imperial");let r=0,n=0,c=0,d=0,h=0,f=0,g=0,o,m=0,b=0,L=0,y=0;function I(){console.log("use metric calculator"),k.innerHTML="",E.innerHTML=`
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
        `,u.innerHTML=`
        <h3 class="header__welcome-text-h3">Welcome!</h3>
        <p class="header__welcome-text-p">Enter your height and weight and you’ll see your BMI result here</p>
        `;let l=document.querySelector("#height-cm"),e=document.querySelector("#weight-kg");c="",l.addEventListener("focus",function(){l.value==="0"&&(l.value="",l.placeholder="")}),l.addEventListener("blur",function(){l.value===""&&(l.value=0)}),e.addEventListener("focus",function(){e.value==="0"&&(e.value="",e.placeholder="")}),e.addEventListener("blur",function(){e.value===""&&(e.value=0)}),l.addEventListener("input",function(){r=l.value,v(r,n)}),e.addEventListener("input",function(){n=e.value,v(r,n)})}function v(l,e){l=parseFloat(l),e=parseFloat(e),console.log("height-cm",l),console.log("weight-kg",e),d=(18.5*(l/100*(l/100))).toFixed(1),h=(24.9*(l/100*(l/100))).toFixed(1),f=d*2.2046,g=h*2.2046;let i=Math.trunc(f/14),a=Math.floor(f-i*14),t=Math.trunc(g/14),s=Math.floor(g-t*14);l>0&e>0&&(c=(e/(l/100*(l/100))).toFixed(1),console.log("this is your BMI:",c),e<d?o="underweight":e>h?o="overweight":o="a healthy weight",w.checked===!0?u.innerHTML=`
                <div class="header__calculations">
                    <div class="header__calculations-block">
                        <p class="header__bmi">Your BMI is...</p>
                        <span class="header__result">${c}</span>
                    </div>
                    <div class="header__calculations-block">
                        <p class="header__conclusion">Your BMI suggests you're ${o}. Your ideal weight is between <span>${d}kgs - ${h}kgs.</span></p>
                    </div>
                </div>
                `:M.checked===!0&&(u.innerHTML=`
                <div class="header__calculations">
                    <div class="header__calculations-block">
                        <p class="header__bmi">Your BMI is...</p>
                        <span class="header__result">${c}</span>
                    </div>
                    <div class="header__calculations-block">
                        <p class="header__conclusion">Your BMI suggests you're ${o}. Your ideal weight is between <span>${i}st ${a}lbs - ${t}st ${s}lbs.</span></p>
                    </div>
                </div>            
                `)),(isNaN(l)||isNaN(e))&&(u.innerHTML=`
            <div class="header__calculations">
                <div class="header__calculations-block">
                    <p class="header__bmi">Your BMI is...</p>
                    <span class="header__result">...</span>
                </div>
                <div class="header__calculations-block">
                    <p class="header__conclusion">Your BMI suggests you're ... . Your ideal weight is between <span>... - ...</span></p>
                </div>
            </div>            
            `)}w.addEventListener("change",l=>{n=0,r=0,I()});M.addEventListener("change",l=>{n=0,r=0,w.checked=!1,console.log("use imperial calculator"),E.innerHTML="",k.innerHTML=`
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
        `,u.innerHTML=`
        <h3 class="header__welcome-text-h3">Welcome!</h3>
        <p class="header__welcome-text-p">Enter your height and weight and you’ll see your BMI result here</p>
        `;let e=document.querySelector("#height-ft"),i=document.querySelector("#height-in"),a=document.querySelector("#weight-st"),t=document.querySelector("#weight-lbs");c="",e.addEventListener("focus",function(){e.value==="0"&&(e.value="",e.placeholder="")}),e.addEventListener("blur",function(){e.value===""&&(e.value=0)}),i.addEventListener("focus",function(){i.value==="0"&&(i.value="",i.placeholder="")}),i.addEventListener("blur",function(){i.value===""&&(i.value=0)}),a.addEventListener("focus",function(){a.value==="0"&&(a.value="",a.placeholder="")}),a.addEventListener("blur",function(){a.value===""&&(a.value=0)}),t.addEventListener("focus",function(){t.value==="0"&&(t.value="",t.placeholder="")}),t.addEventListener("blur",function(){t.value===""&&(t.value=0)}),e.addEventListener("input",function(){m=parseFloat(e.value)||0,p()}),i.addEventListener("input",function(){b=parseFloat(i.value)||0,p()}),a.addEventListener("input",function(){L=parseFloat(a.value)||0,p()}),t.addEventListener("input",function(){y=parseFloat(t.value)||0,p()})});function p(){const l=m+b,e=L+y;if(l>0&&e>0){const{heightCM:i,weightKG:a}=S(m,b,L,y);v(i,a)}else n=isNaN,v(r,n)}function S(l,e,i,a){const t=l*12+e,s=i*14+a;return r=t*2.54,n=s*.453592,console.log(r,"cm",n,"kg"),{heightCM:r,weightKG:n}}I();
