//if condition assignment

function launchBrowser() {
    if (browser ==="chrome") {
        console.log("chrome browser is launched");
        console.log(typeof browser);
    }
    else if (browser ==="firefox") {
        console.log("firefox browser is launched");
        console.log(typeof browser);
    } else {
       console.log("Edge browser is launched"); 
       console.log(typeof browser);
    }
}
 const browser = "edge"
 launchBrowser()
//swtich case assignment

 function runTests() {
    switch (testype) {
        case "smoke":
            console.log("smoke test is running");
            break;
        case "sanity":
             console.log("sanity test is running");
             break;
        case "regression":
             console.log("regression test is running");
             break;     
        default:
            console.log("smoke test is running");
            break;

    }
    
 }
   const testype = "sanity"
   runTests()