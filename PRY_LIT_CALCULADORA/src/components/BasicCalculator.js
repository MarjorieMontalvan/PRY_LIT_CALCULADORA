import { LitElement, html, css } from 'https://cdn.jsdelivr.net/npm/lit@3.1.2/+esm';

class BasicCalculator extends LitElement {

    static properties = {
        displayValue: { type: String },
    };

    constructor() {
        super();
        this.displayValue = '0';
        this.firstOperand = null;
        this.waitingForSecondOperand = false;
        this.operator = null;
    }

    createRenderRoot() {
        return this;
    }

    // --- Lógica de la Calculadora ---

    inputDigit(digit) {
        if (this.waitingForSecondOperand) {
            this.displayValue = String(digit);
            this.waitingForSecondOperand = false;
        } else {
            this.displayValue = this.displayValue === '0' ? String(digit) : this.displayValue + digit;
        }
    }

    inputDecimal() {
        if (this.waitingForSecondOperand) {
            this.displayValue = '0.';
            this.waitingForSecondOperand = false;
            return;
        }

        if (!this.displayValue.includes('.')) {
            this.displayValue += '.';
        }
    }

    clearAll() {
        this.displayValue = '0';
        this.firstOperand = null;
        this.waitingForSecondOperand = false;
        this.operator = null;
    }

    handleOperator(nextOperator) {
        const inputValue = parseFloat(this.displayValue);

        if (this.operator && this.waitingForSecondOperand) {
            this.operator = nextOperator;
            return;
        }

        if (this.firstOperand === null) {
            this.firstOperand = inputValue;
        } else if (this.operator) {
            const currentValue = this.firstOperand || 0;
            const result = this.calculate(currentValue, inputValue, this.operator);

            // Redondear para evitar problemas de coma flotante largos
            this.displayValue = String(parseFloat(result.toFixed(7)));
            this.firstOperand = result;
        }

        this.waitingForSecondOperand = true;
        this.operator = nextOperator;
    }

    calculate(first, second, op) {
        switch (op) {
            case '+': return first + second;
            case '-': return first - second;
            case '*': return first * second;
            case '/': return first / second;
            case '=': return second;
            default: return second;
        }
    }

    // --- Renderizado (Template) ---

    render() {
        return html`
                    <div class="card shadow p-3 mb-5 bg-body rounded" style="width: 320px;">
                        <div class="card-body p-0">
                            <!-- Pantalla -->
                            <div class="mb-3 bg-dark text-white text-end p-3 rounded fs-1" style="font-family: monospace; overflow: hidden;">
                                ${this.displayValue}
                            </div>

                            <!-- Teclado Grid Bootstrap -->
                            <div class="row g-2">
                                <!-- Fila 1: AC 75% -->
                                <div class="col-9">
                                    <button class="btn btn-danger calc-btn" @click="${this.clearAll}">AC</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-secondary calc-btn" @click="${() => this.handleOperator('/')}">÷</button>
                                </div>

                                <!-- Fila 2: 7, 8, 9, Multiplicación -->
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(7)}">7</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(8)}">8</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(9)}">9</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-secondary calc-btn" @click="${() => this.handleOperator('*')}">×</button>
                                </div>

                                <!-- Fila 3: 4, 5, 6, Resta -->
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(4)}">4</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(5)}">5</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(6)}">6</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-secondary calc-btn" @click="${() => this.handleOperator('-')}">-</button>
                                </div>

                                <!-- Fila 4: 1, 2, 3, Suma -->
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(1)}">1</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(2)}">2</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(3)}">3</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-secondary calc-btn" @click="${() => this.handleOperator('+')}">+</button>
                                </div>

                                <!-- Fila 5: 0 (doble ancho), Punto, Igual -->
                                <div class="col-6">
                                    <button class="btn btn-light calc-btn border" @click="${() => this.inputDigit(0)}">0</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-light calc-btn border" @click="${this.inputDecimal}">.</button>
                                </div>
                                <div class="col-3">
                                    <button class="btn btn-primary calc-btn" @click="${() => this.handleOperator('=')}">=</button>
                                </div>
                                
                            </div> <!-- Fin Grid -->
                        </div>
                    </div>
                `;
    }
}
customElements.define('basic-calculator', BasicCalculator);