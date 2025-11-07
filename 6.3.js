function safeWhileLoop(conditionFn, actionFn, maxIterations = 1000) {
    let iterations = 0;

    while (conditionFn()) {
        actionFn();
        iterations++;

        if (iterations >= maxIterations) {
            console.warn("⚠️ Osiągnięto maksymalny limit iteracji (" + maxIterations + "). Pętla została przerwana.");
            break;
        }
    }

    console.log("✅ Pętla zakończona. Liczba wykonanych iteracji:", iterations);
    return iterations;
}
