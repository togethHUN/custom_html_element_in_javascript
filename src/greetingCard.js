class GreetingCard extends HTMLElement {
    constructor() {
        super();
        const name = this.getAttribute('name');
        const message = this.getAttribute('message');

        this.innerHTML = `
            <div class="card">
                <div class="card-header">
                    <h1>${name}</h1>
                </div>
                <div class="card-body">
                    <p>${message}</p>
                </div>
            </div>
        `        

    }
    connectedCallback() {
        console.log('DOM-ba került...');
    }
}

customElements.define('greeting-card', GreetingCard);