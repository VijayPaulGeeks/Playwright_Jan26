enum Environment{

    LOCAL = "local development and test",
    DEVELOPMENT = "Development process",
    STAGING = "Testing and UAT",
    PRODUCTION = "Live"
    }
    function runTests (env:Environment) {
        console.log(`Running the test in ${env} environment`);
        

    }

    runTests(Environment.LOCAL);
    runTests(Environment.DEVELOPMENT);
    runTests(Environment.STAGING);
    runTests(Environment.STAGING)

