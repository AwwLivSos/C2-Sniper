// NAJBITNIJA STAVKA - NAĆI POMOĆU INSPECT ELEMENTA VRIJEDNOST KONKRETNOG ODABIRA
const TARGET_VALUE = "3330";

const AUTO_REFRESH = true; 

const REFRESH_INTERVAL = 250; 

function autoSelectAndSave() {
    const radioButton = document.querySelector(`input[type="radio"][value="${TARGET_VALUE}"]`);

    if (radioButton) {

        if (radioButton.checked) {
            console.log("Zeljeni termin odabran, kraj skripte");
            return; 
        }
        
        if (radioButton.disabled) {
            console.log("Odabir nije jos omogucen, refresh...");
            if (AUTO_REFRESH) setTimeout(() => window.location.reload(), REFRESH_INTERVAL);
            return;
        }

        console.log("Odabir pronadjen, selektujem...");
        radioButton.checked = true;

        const submitButton = document.querySelector('input[type="submit"][value="Save my choice"]');

        if (submitButton) {
            submitButton.click();
        } else {
            console.log("Save dugme nije locirano, forsiram potvrdu");
            const form = radioButton.closest('form');
            if (form) form.submit();
        }
    
    } else {
        console.log(`Trazeni odabir: ${TARGET_VALUE} nije pronadjen, greska u biranju termina!`);
        return;
    }
}

autoSelectAndSave();